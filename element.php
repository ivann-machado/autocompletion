<?php
require_once 'config.php';
include 'header.php';

$id = isset($_GET['id']) ? (int) $_GET['id'] : 0;
$item = null;

if ($id) {
	try {
		$stmt = $pdo->prepare("SELECT * FROM pokemon WHERE id = :id");
		$stmt->execute([':id' => $id]);
		$item = $stmt->fetch(PDO::FETCH_ASSOC);
	} catch (PDOException $e) {
		echo "Error: " . $e->getMessage();
	}
}
?>

<?php if ($item): ?>
	<div class="element-card">
		<h1>
			<?= htmlspecialchars($item['name']); ?>
		</h1>
		<div class="type">
			<?= htmlspecialchars($item['type']); ?>
		</div>
		<p class="description">
			<?= htmlspecialchars($item['description']); ?>
		</p>
		<br>
		<a href="index.php" style="color: #4285f4; text-decoration: none;">Retour à l'accueil</a>
	</div>
<?php else: ?>
	<p>Élément non trouvé.</p>
<?php endif; ?>

</main>
</body>

</html>