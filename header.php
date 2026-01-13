<?php include 'head.php'; ?>
<header>
	<div class="logo">
		<a href="index.php">PokéSearch</a>
	</div>
	<div class="search-container">
		<input type="text" id="search-input" class="search-bar" placeholder="Rechercher un Pokémon..."
			autocomplete="off">
		<div id="suggestions-list" class="suggestions-list"></div>
	</div>
</header>
<main>