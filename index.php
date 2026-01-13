<?php include 'head.php'; ?>
	<main class="home-container">
		<div class="home-logo">
			<span>P</span><span>o</span><span>k</span><span>é</span><span>S</span><span>earch</span>
		</div>
		<div class="search-container">
			<input type="text" id="search-input" class="search-bar" placeholder="Rechercher un Pokémon..."
				autocomplete="off">
			<form action="recherche.php" method="GET" style="display:none;" id="search-form">
				<input type="hidden" name="search" id="hidden-search-input">
			</form>
			<div id="suggestions-list" class="suggestions-list"></div>
		</div>

	</main>
</body>

</html>