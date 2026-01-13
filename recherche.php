<?php
require_once 'config.php';
include 'header.php';

$search = isset($_GET['search']) ? $_GET['search'] : '';
$results = [];

if ($search) {
	try {
		$stmt = $pdo->prepare("SELECT * FROM pokemon WHERE name LIKE :search");
		$stmt->execute([':search' => '%' . $search . '%']);
		$results = $stmt->fetchAll(PDO::FETCH_ASSOC);
	} catch (PDOException $e) {
		echo "Error: " . $e->getMessage();
	}
}
?>
<div class="results-container">
	<p class="result-meta">Résultats pour "
		<?= htmlspecialchars($search); ?>"
	</p>

	<?php if (count($results) > 0): ?>
		<?php foreach ($results as $item): ?>
			<div class="result-item">
				<h3><a href="element.php?id=<?= $item['id']; ?>">
						<?= htmlspecialchars($item['name']); ?>
					</a></h3>
				<p>
					<?= htmlspecialchars($item['description']); ?>
				</p>
			</div>
		<?php endforeach; ?>
	<?php else: ?>
		<p>Aucun résultat trouvé.</p>
	<?php endif; ?>
</div>
</main>
</body>

</html>