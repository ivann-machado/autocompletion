<?php
require_once 'config.php';

if (isset($_GET['search']) && !empty($_GET['search'])) {
	$search = $_GET['search'];

	$stmtStarts = $pdo->prepare("SELECT * FROM pokemon WHERE name LIKE :search ORDER BY name ASC");
	$stmtStarts->execute([':search' => $search . '%']);
	$startsWith = $stmtStarts->fetchAll(PDO::FETCH_ASSOC);

	$stmtContains = $pdo->prepare("SELECT * FROM pokemon WHERE name LIKE :search AND name NOT LIKE :start_search ORDER BY name ASC");
	$stmtContains->execute([':search' => '%' . $search . '%', ':start_search' => $search . '%']);
	$contains = $stmtContains->fetchAll(PDO::FETCH_ASSOC);

	echo json_encode([
		'startsWith' => $startsWith,
		'contains' => $contains
	]);
} else {
	echo json_encode([
		'startsWith' => [],
		'contains' => []
	]);
}