<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'method_not_allowed']);
}

$input = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($input)) {
    respond(400, ['error' => 'invalid_request']);
}

$action = $input['action'] ?? '';
$token = $input['token'] ?? '';
if (!in_array($action, ['state', 'vote'], true) || !is_string($token) || !preg_match('/^[a-f0-9-]{32,36}$/i', $token)) {
    respond(400, ['error' => 'invalid_request']);
}

$storePath = __DIR__ . DIRECTORY_SEPARATOR . 'support-store.php';
$storeMarker = "<?php exit; ?>\n";
$handle = @fopen($storePath, 'c+');
if ($handle === false || !flock($handle, LOCK_EX)) {
    if (is_resource($handle)) {
        fclose($handle);
    }
    respond(503, ['error' => 'storage_unavailable']);
}
@chmod($storePath, 0600);

rewind($handle);
$contents = stream_get_contents($handle);
if ($contents === false) {
    flock($handle, LOCK_UN);
    fclose($handle);
    respond(503, ['error' => 'storage_unavailable']);
}

$needsWrite = $contents === '';
if ($needsWrite) {
    $votes = [];
} elseif (strncmp($contents, $storeMarker, strlen($storeMarker)) !== 0) {
    flock($handle, LOCK_UN);
    fclose($handle);
    respond(500, ['error' => 'storage_invalid']);
} else {
    $store = json_decode(substr($contents, strlen($storeMarker)), true);
    if (!is_array($store) || !isset($store['votes']) || !is_array($store['votes'])) {
        flock($handle, LOCK_UN);
        fclose($handle);
        respond(500, ['error' => 'storage_invalid']);
    }
    $votes = $store['votes'];
}

$voteHash = hash('sha256', strtolower($token));
$alreadyVoted = in_array($voteHash, $votes, true);
$incremented = false;
if ($action === 'vote' && !$alreadyVoted) {
    $votes[] = $voteHash;
    $alreadyVoted = true;
    $incremented = true;
    $needsWrite = true;
}

if ($needsWrite) {
    $encoded = json_encode(['votes' => $votes], JSON_UNESCAPED_SLASHES);
    if ($encoded === false) {
        flock($handle, LOCK_UN);
        fclose($handle);
        respond(500, ['error' => 'storage_invalid']);
    }
    $payload = $storeMarker . $encoded;
    rewind($handle);
    $written = ftruncate($handle, 0) ? fwrite($handle, $payload) : false;
    if ($written !== strlen($payload) || !fflush($handle)) {
        flock($handle, LOCK_UN);
        fclose($handle);
        respond(503, ['error' => 'storage_unavailable']);
    }
}

flock($handle, LOCK_UN);
fclose($handle);
$baseCount = 6790;
respond(200, [
    'count' => $baseCount + count($votes),
    'voted' => $alreadyVoted,
    'incremented' => $incremented,
]);
