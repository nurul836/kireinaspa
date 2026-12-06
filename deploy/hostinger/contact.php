<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function finish(int $status): never {
    http_response_code($status);
    echo json_encode(['ok' => $status === 200]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    finish(405);
}
$configPath = dirname(__DIR__, 2) . '/kireina-contact.php';
if (!is_file($configPath)) finish(503);
$config = require $configPath;
if (!is_array($config) || !is_array($config['origins'] ?? null) ||
    !filter_var($config['from'] ?? '', FILTER_VALIDATE_EMAIL) || !filter_var($config['to'] ?? '', FILTER_VALIDATE_EMAIL) ||
    strlen($config['rate_secret'] ?? '') < 32) finish(503);
if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', $config['origins'], true)) finish(403);
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') finish(415);

$raw = file_get_contents('php://input', false, null, 0, 12289);
if ($raw === false || strlen($raw) > 12288) finish(413);
$form = json_decode($raw, true);
if (!is_array($form)) finish(400);

$limits = ['name' => 100, 'email' => 254, 'phone' => 40, 'subject' => 100, 'message' => 1500, 'website' => 100];
foreach ($limits as $field => $limit) {
    $value = $form[$field] ?? '';
    if (!is_string($value) || !mb_check_encoding($value, 'UTF-8') || mb_strlen($value) > $limit) finish(422);
    $form[$field] = trim($value);
}
if ($form['website'] !== '') finish(422);
if ($form['name'] === '' || $form['subject'] === '' || mb_strlen($form['message']) < 5 ||
    !filter_var($form['email'], FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n\x00]/', $form['email'])) finish(422);

$state = fopen(dirname($configPath) . '/kireina-contact-rate.json', 'c+');
if ($state === false || !flock($state, LOCK_EX)) finish(503);
$now = time();
$records = json_decode(stream_get_contents($state) ?: '{}', true);
$records = is_array($records) ? array_filter($records, static fn($times) => is_array($times)) : [];
foreach ($records as $key => $times) {
    $records[$key] = array_values(array_filter($times, static fn($time) => is_int($time) && $time > $now - 3600));
    if ($records[$key] === []) unset($records[$key]);
}
$key = hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown', $config['rate_secret']);
$used = $records[$key] ?? [];
if (count($used) >= 5 || array_sum(array_map('count', $records)) >= 60) {
    header('Retry-After: 3600');
    finish(429);
}
$records[$key][] = $now;
rewind($state);
if (!ftruncate($state, 0) || fwrite($state, json_encode($records)) === false || !fflush($state)) finish(503);
flock($state, LOCK_UN);
fclose($state);

$body = "Name: {$form['name']}\nEmail: {$form['email']}\nPhone: {$form['phone']}\nSubject: {$form['subject']}\n\n{$form['message']}";
$headers = ['From' => $config['from'], 'Reply-To' => $form['email'], 'Content-Type' => 'text/plain; charset=UTF-8'];
if (!mail($config['to'], 'New enquiry from the Kireina website', $body, $headers)) finish(502);
finish(200);
