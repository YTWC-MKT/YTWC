<?php
// Receives enquiries from the Contact and Careers forms and emails them to the
// studio inboxes. The site is otherwise fully static, so this is the only server code.
//
// Mail goes out through the connect@ytwc.in mailbox over authenticated SMTP, so Gmail
// and other providers accept it. The mailbox password lives in a file OUTSIDE the
// public web folder (see MAIL_CONFIG below), never in this file or the site code.
// If that file is missing, it falls back to PHP's plain mail().
//
// After the studio email is sent, the visitor gets a short fixed-text acknowledgement
// from connect@ytwc.in (SMTP only; skipped if SMTP isn't configured or the send fails).
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

// Every enquiry is delivered to all of these inboxes; none are shown on the website.
const TO_EMAILS = ['connect@ytwc.in', 'hi.ytwc@gmail.com'];
const FROM_EMAIL = 'connect@ytwc.in';
const SMTP_HOST = 'ssl://smtp.hostinger.com';
const SMTP_PORT = 465;
const MAX_PER_HOUR = 5;
const MAX_ACKS_PER_EMAIL_PER_DAY = 2;
// .../domains/ytwc.in/ytwc_mail_config.php  (one level above public_html)
define('MAIL_CONFIG', dirname(__DIR__, 2) . '/ytwc_mail_config.php');

function respond(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body);
    exit;
}

function header_safe(string $v): string {
    return trim(preg_replace('/[\r\n"<>]+/', ' ', $v));
}

// Minimal authenticated SMTP client (implicit TLS). Returns true only if the server
// accepted the message for every recipient.
function smtp_send(string $user, string $pass, array $to, string $headers, string $body): bool {
    $fp = @stream_socket_client(SMTP_HOST . ':' . SMTP_PORT, $errno, $errstr, 15);
    if (!$fp) {
        error_log("ytwc smtp: connect failed ($errno) $errstr");
        return false;
    }
    stream_set_timeout($fp, 15);

    $read = function () use ($fp): string {
        $data = '';
        while (($line = fgets($fp, 515)) !== false) {
            $data .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') break;
        }
        return $data;
    };
    $expect = function (string $reply, array $codes): bool {
        foreach ($codes as $c) {
            if (strncmp($reply, (string) $c, 3) === 0) return true;
        }
        return false;
    };
    $send = function (string $cmd) use ($fp): void {
        fwrite($fp, $cmd . "\r\n");
    };

    $ok = false;
    do {
        if (!$expect($read(), [220])) break;
        $send('EHLO ytwc.in');
        if (!$expect($read(), [250])) break;
        $send('AUTH LOGIN');
        if (!$expect($read(), [334])) break;
        $send(base64_encode($user));
        if (!$expect($read(), [334])) break;
        $send(base64_encode($pass));
        if (!$expect($read(), [235])) {
            error_log('ytwc smtp: authentication rejected');
            break;
        }
        $send('MAIL FROM:<' . $user . '>');
        if (!$expect($read(), [250])) break;
        $rcptOk = true;
        foreach ($to as $rcpt) {
            $send('RCPT TO:<' . $rcpt . '>');
            if (!$expect($read(), [250, 251])) { $rcptOk = false; break; }
        }
        if (!$rcptOk) break;
        $send('DATA');
        if (!$expect($read(), [354])) break;
        // Body is base64 so it can never contain a lone "." line.
        fwrite($fp, $headers . "\r\n\r\n" . $body . "\r\n.\r\n");
        if (!$expect($read(), [250])) break;
        $ok = true;
    } while (false);

    @fwrite($fp, "QUIT\r\n");
    fclose($fp);
    return $ok;
}

// Fixed-text acknowledgement. The only visitor-supplied value in it is a sanitised first
// name, so the endpoint cannot be used to send arbitrary content to someone else.
function send_ack(array $cfg, string $toEmail, string $name, bool $isCareer): bool {
    $bucket = sys_get_temp_dir() . '/ytwc_ack_' . md5(strtolower($toEmail)) . '.json';
    $now = time();
    $hits = [];
    if (is_file($bucket)) {
        $hits = json_decode((string) file_get_contents($bucket), true) ?: [];
        $hits = array_values(array_filter($hits, fn($t) => is_int($t) && $t > $now - 86400));
    }
    if (count($hits) >= MAX_ACKS_PER_EMAIL_PER_DAY) return false;

    $first = preg_replace('/[^\p{L}\p{M} .\'-]/u', '', explode(' ', trim($name))[0] ?? '');
    $first = mb_substr($first, 0, 30);
    $hi = $first !== '' ? "Hi $first," : 'Hello,';

    if ($isCareer) {
        $subject = "We've received your application - YTWC";
        $what = 'your application';
        $next = "Our team will review it and get in touch if there is a match for an open role.";
    } else {
        $subject = "We've received your enquiry - YTWC";
        $what = 'your enquiry';
        $next = "Our team will reply within 24 hours (Monday to Saturday, 10 AM to 7 PM). If it is urgent, call or WhatsApp us on +91 99904 33338.";
    }

    $lines = [
        $hi,
        '',
        "Thank you for contacting YTWC Production House, Gurgaon. We have received $what.",
        '',
        $next,
        '',
        'In the meantime, you can see our work at https://ytwc.in/portfolio/',
        '',
        'Warm regards,',
        'Team YTWC',
        'YTWC Pvt Ltd | Sector 77, Gurugram',
        'connect@ytwc.in | https://ytwc.in',
        '',
        'This is an automatic acknowledgement. You can reply to this email to add anything.',
    ];

    $headers = [
        'From: YTWC Production House <' . FROM_EMAIL . '>',
        'Reply-To: ' . FROM_EMAIL,
        'To: ' . $toEmail,
        'Subject: =?UTF-8?B?' . base64_encode($subject) . '?=',
        'Date: ' . date('r'),
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@ytwc.in>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        'Auto-Submitted: auto-replied',
        'X-Auto-Response-Suppress: All',
    ];

    $ok = smtp_send(
        (string) $cfg['user'],
        (string) $cfg['pass'],
        [$toEmail],
        implode("\r\n", $headers),
        chunk_split(base64_encode(implode("\r\n", $lines)), 76, "\r\n")
    );
    if ($ok) {
        $hits[] = $now;
        @file_put_contents($bucket, json_encode($hits), LOCK_EX);
    }
    return $ok;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

// The Careers form posts multipart/form-data (it carries a resume file); the Contact
// form posts JSON.
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'multipart/form-data') === 0) {
    $data = $_POST;
} else {
    $raw = file_get_contents('php://input');
    if ($raw === false || strlen($raw) > 20000) {
        respond(413, ['ok' => false, 'error' => 'too_large']);
    }
    $data = json_decode($raw, true);
    if (!is_array($data)) {
        respond(400, ['ok' => false, 'error' => 'bad_json']);
    }
}

const MAX_RESUME_BYTES = 5 * 1024 * 1024;

// Returns the uploaded resume (PDF, DOC or DOCX, up to 5 MB) or null if it is missing
// or not a genuine document. Type is checked from the file's own header bytes, not
// from the name or the browser-supplied MIME type.
function read_resume($f, string $applicant): ?array {
    if (!is_array($f) || ($f['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) return null;
    $size = (int) ($f['size'] ?? 0);
    if ($size <= 0 || $size > MAX_RESUME_BYTES) return null;
    $tmp = (string) ($f['tmp_name'] ?? '');
    if ($tmp === '' || !is_uploaded_file($tmp)) return null;

    $ext = strtolower(pathinfo((string) ($f['name'] ?? ''), PATHINFO_EXTENSION));
    $types = [
        'pdf'  => 'application/pdf',
        'doc'  => 'application/msword',
        'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    if (!isset($types[$ext])) return null;

    $data = file_get_contents($tmp);
    if ($data === false || $data === '') return null;
    $ok = ($ext === 'pdf'  && strncmp($data, '%PDF-', 5) === 0)
       || ($ext === 'docx' && strncmp($data, "PK\x03\x04", 4) === 0)
       || ($ext === 'doc'  && strncmp($data, "\xD0\xCF\x11\xE0\xA1\xB1\x1A\xE1", 8) === 0);
    if (!$ok) return null;

    $base = trim(preg_replace('/[^A-Za-z0-9]+/', '_', $applicant), '_');
    $base = $base !== '' ? substr($base, 0, 40) : 'Applicant';
    return ['name' => "Resume_$base.$ext", 'mime' => $types[$ext], 'size' => $size, 'data' => $data];
}

function field(array $d, string $key, int $max, bool $multiline = false): string {
    $v = isset($d[$key]) && is_string($d[$key]) ? $d[$key] : '';
    $v = mb_substr(trim($v), 0, $max);
    return $multiline ? str_replace("\r", '', $v) : trim(preg_replace('/\s+/', ' ', $v));
}

// Bot traps: a hidden field real visitors never see, and a minimum fill time. Bots get
// a normal-looking success so they do not retry; nothing is sent. A missing timing
// value is allowed so a page cached from before this check still works.
$trap = field($data, 'website_url', 200);
$elapsed = isset($data['elapsed_ms']) && is_numeric($data['elapsed_ms']) ? (int) $data['elapsed_ms'] : null;
if ($trap !== '' || ($elapsed !== null && $elapsed < 2000)) {
    error_log('ytwc form: bot submission dropped');
    respond(200, ['ok' => true]);
}

$name    = field($data, 'name', 120);
$email   = field($data, 'email', 160);
$phone   = field($data, 'phone', 40);
$company = field($data, 'company', 160);
$service = field($data, 'service', 160);
$message = field($data, 'message', 4000, true);

if ($name === '' || $phone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'validation']);
}

$isCareer = stripos($service, 'Careers:') === 0;
$resume = null;
if ($isCareer) {
    $resume = read_resume($_FILES['resume'] ?? null, $name);
    if ($resume === null) {
        respond(422, ['ok' => false, 'error' => 'resume_required']);
    }
}

// Light per-IP throttle: stops a bot from turning this endpoint into a mail cannon.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$bucket = sys_get_temp_dir() . '/ytwc_contact_' . md5($ip) . '.json';
$now = time();
$hits = [];
if (is_file($bucket)) {
    $hits = json_decode((string) file_get_contents($bucket), true) ?: [];
    $hits = array_values(array_filter($hits, fn($t) => is_int($t) && $t > $now - 3600));
}
if (count($hits) >= MAX_PER_HOUR) {
    respond(429, ['ok' => false, 'error' => 'rate_limited']);
}
$hits[] = $now;
@file_put_contents($bucket, json_encode($hits), LOCK_EX);

$subject = ($isCareer ? '[ytwc.in] Job application: ' : '[ytwc.in] New enquiry: ') . $name;

$lines = [
    $isCareer ? 'New job application from ytwc.in' : 'New enquiry from ytwc.in',
    '',
    "Name:    $name",
    "Phone:   $phone",
    "Email:   $email",
];
if ($company !== '') $lines[] = "Company: $company";
if ($service !== '') $lines[] = "Service: $service";
if ($resume !== null) $lines[] = 'Resume:  attached (' . $resume['name'] . ', ' . round($resume['size'] / 1024) . ' KB)';
$lines[] = '';
$lines[] = $message !== '' ? $message : '(no message)';
$lines[] = '';
$lines[] = "Sent from IP $ip at " . date('Y-m-d H:i:s T');
$text = implode("\r\n", $lines);

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$replyName = header_safe($name);
$headerLines = [
    'From: YTWC Website <' . FROM_EMAIL . '>',
    'Reply-To: ' . $replyName . ' <' . $email . '>',
    'To: ' . implode(', ', TO_EMAILS),
    'Subject: ' . $encodedSubject,
    'Date: ' . date('r'),
    'Message-ID: <' . bin2hex(random_bytes(12)) . '@ytwc.in>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    'X-Mailer: ytwc-contact-form',
];

$mailBody = chunk_split(base64_encode($text), 76, "\r\n");
if ($resume !== null) {
    $boundary = 'ytwc_' . bin2hex(random_bytes(12));
    $headerLines = array_values(array_filter($headerLines, function ($h) {
        return strncmp($h, 'Content-Type:', 13) !== 0 && strncmp($h, 'Content-Transfer-Encoding:', 26) !== 0;
    }));
    $headerLines[] = 'Content-Type: multipart/mixed; boundary="' . $boundary . '"';
    $fn = $resume['name'];
    $mailBody = "--$boundary\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($text), 76, "\r\n")
        . "--$boundary\r\n"
        . "Content-Type: {$resume['mime']}; name=\"$fn\"\r\nContent-Transfer-Encoding: base64\r\n"
        . "Content-Disposition: attachment; filename=\"$fn\"\r\n\r\n"
        . chunk_split(base64_encode($resume['data']), 76, "\r\n")
        . "--$boundary--\r\n";
}

$sent = false;
$smtpCfg = null;

if (is_file(MAIL_CONFIG)) {
    $cfg = include MAIL_CONFIG;
    if (is_array($cfg) && !empty($cfg['user']) && !empty($cfg['pass'])) {
        $smtpCfg = $cfg;
        $sent = smtp_send(
            (string) $cfg['user'],
            (string) $cfg['pass'],
            TO_EMAILS,
            implode("\r\n", $headerLines),
            $mailBody
        );
    }
}

if (!$sent) {
    // Fallback: PHP's built-in mail() (less reliable, but better than losing the lead).
    $mailHeaders = array_values(array_filter($headerLines, function ($h) {
        return strncmp($h, 'To:', 3) !== 0 && strncmp($h, 'Subject:', 8) !== 0;
    }));
    $sent = mail(
        implode(', ', TO_EMAILS),
        $encodedSubject,
        $mailBody,
        implode("\r\n", $mailHeaders)
    );
}

if (!$sent) {
    error_log('ytwc contact form: no mail path succeeded for ' . $email);
    respond(502, ['ok' => false, 'error' => 'mail_failed']);
}

if ($smtpCfg !== null) {
    try {
        send_ack($smtpCfg, $email, $name, $isCareer);
    } catch (Throwable $e) {
        error_log('ytwc ack failed: ' . $e->getMessage());
    }
}

respond(200, ['ok' => true]);
