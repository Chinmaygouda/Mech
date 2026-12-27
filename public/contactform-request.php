<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'ok' => false,
        'error' => 'Method not allowed. Please submit the enquiry using POST.',
    ]);
    exit;
}

/**
 * Strip CR/LF sequences to prevent email header injection.
 */
function sanitize_header_value(string $value): string
{
    $cleaned = str_replace(["\r", "\n", "%0a", "%0d"], ' ', trim($value));
    return preg_replace('/\s+/', ' ', $cleaned) ?? '';
}

function clean_text(string $value, int $maxLength = 4000): string
{
    $trimmed = trim(strip_tags($value));
    if (function_exists('mb_substr')) {
        return mb_substr($trimmed, 0, $maxLength, 'UTF-8');
    }
    return substr($trimmed, 0, $maxLength);
}

$fname      = clean_text((string) ($_POST['fname'] ?? ''), 150);
$company    = clean_text((string) ($_POST['company'] ?? ''), 200);
$emailRaw   = sanitize_header_value((string) ($_POST['email'] ?? ''));
$mobileNum  = clean_text((string) ($_POST['mobile_num'] ?? ''), 40);
$messageTxt = clean_text((string) ($_POST['message_txt'] ?? ''), 5000);

// Basic honeypot trap if present
$honeypot = trim((string) ($_POST['website'] ?? ''));
if ($honeypot !== '') {
    http_response_code(200);
    echo json_encode(['ok' => true, 'message' => 'Enquiry received.']);
    exit;
}

if ($fname === '' || $emailRaw === '' || $messageTxt === '') {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'error' => 'Please provide your name, email address, and test requirement.',
    ]);
    exit;
}

$email = filter_var($emailRaw, FILTER_VALIDATE_EMAIL);
if ($email === false) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'error' => 'Please enter a valid email address.',
    ]);
    exit;
}

// Optional file upload handling (supports input name "attachment" or "file")
$uploadedFile = null;
$fileKey = isset($_FILES['attachment']) ? 'attachment' : (isset($_FILES['file']) ? 'file' : null);

if ($fileKey !== null && isset($_FILES[$fileKey]) && $_FILES[$fileKey]['error'] !== UPLOAD_ERR_NO_FILE) {
    $file = $_FILES[$fileKey];
    if ($file['error'] !== UPLOAD_ERR_OK) {
        http_response_code(400);
        echo json_encode([
            'ok' => false,
            'error' => 'File upload failed. Please keep attachments under 10 MB.',
        ]);
        exit;
    }

    $maxBytes = 10 * 1024 * 1024;
    if ((int) $file['size'] > $maxBytes) {
        http_response_code(400);
        echo json_encode([
            'ok' => false,
            'error' => 'Attachment exceeds the 10 MB limit.',
        ]);
        exit;
    }

    $origName = basename((string) $file['name']);
    $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
    $allowedExts = [
        'pdf', 'step', 'stp', 'iges', 'igs', 'dwg', 'dxf',
        'png', 'jpg', 'jpeg', 'webp', 'zip', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'txt',
    ];

    if (!in_array($ext, $allowedExts, true)) {
        http_response_code(400);
        echo json_encode([
            'ok' => false,
            'error' => 'Unsupported attachment format. Allowed: PDF, CAD (STEP/IGES/DWG/DXF), ZIP, Office, or images.',
        ]);
        exit;
    }

    if (is_uploaded_file((string) $file['tmp_name'])) {
        $content = file_get_contents((string) $file['tmp_name']);
        if ($content !== false) {
            $safeFilename = preg_replace('/[^a-zA-Z0-9._-]/', '_', $origName) ?: ('attachment.' . $ext);
            $uploadedFile = [
                'name' => $safeFilename,
                'type' => 'application/octet-stream',
                'data' => chunk_split(base64_encode($content)),
            ];
        }
    }
}

$recipient = 'marketing@mechaniclabs.in';
$subjectName = sanitize_header_value($fname);
$subjectCompany = $company !== '' ? ' (' . sanitize_header_value($company) . ')' : '';
$subject = 'New Website Enquiry from ' . $subjectName . $subjectCompany;

$bodyLines = [
    'Mechanic Labs Website Enquiry',
    '----------------------------------------',
    'Name:     ' . $fname,
    'Company:  ' . ($company !== '' ? $company : 'Not specified'),
    'Email:    ' . $email,
    'Phone:    ' . ($mobileNum !== '' ? $mobileNum : 'Not specified'),
    'File:     ' . ($uploadedFile !== null ? $uploadedFile['name'] : 'None'),
    '',
    'Requirement / Message:',
    $messageTxt,
    '',
    'Submitted at: ' . gmdate('Y-m-d H:i:s') . ' UTC',
];
$plainBody = implode("\r\n", $bodyLines);

$headers = [
    'MIME-Version: 1.0',
    'From: Mechanic Labs Website <noreply@mechaniclabs.in>',
    'Reply-To: ' . $email,
    'X-Mailer: PHP/' . PHP_VERSION,
];

if ($uploadedFile !== null) {
    $boundary = 'ML_BOUNDARY_' . bin2hex(random_bytes(12));
    $headers[] = 'Content-Type: multipart/mixed; boundary="' . $boundary . '"';

    $message  = '--' . $boundary . "\r\n";
    $message .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $message .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $message .= $plainBody . "\r\n\r\n";

    $message .= '--' . $boundary . "\r\n";
    $message .= 'Content-Type: ' . $uploadedFile['type'] . '; name="' . $uploadedFile['name'] . "\"\r\n";
    $message .= "Content-Transfer-Encoding: base64\r\n";
    $message .= 'Content-Disposition: attachment; filename="' . $uploadedFile['name'] . "\"\r\n\r\n";
    $message .= $uploadedFile['data'] . "\r\n";
    $message .= '--' . $boundary . "--\r\n";
} else {
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';
    $message = $plainBody;
}

$sent = @mail($recipient, $subject, $message, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Unable to dispatch email on this server. Please email marketing@mechaniclabs.in or call +91 95383 94613 directly.',
    ]);
    exit;
}

http_response_code(200);
echo json_encode([
    'ok' => true,
    'message' => 'Thank you. Your requirement has been sent to our engineering team at marketing@mechaniclabs.in.',
]);
