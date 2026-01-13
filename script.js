document.addEventListener('DOMContentLoaded', () => {
	const searchInput = document.getElementById('search-input');
	const suggestionsList = document.getElementById('suggestions-list');

	if (!searchInput || !suggestionsList) return;

	let debounceTimer;
	let currentFocus = -1;

	searchInput.addEventListener('input', (e) => {
		const searchTerm = e.target.value.trim();
		currentFocus = -1;

		clearTimeout(debounceTimer);

		if (searchTerm.length === 0) {
			suggestionsList.style.display = 'none';
			suggestionsList.innerHTML = '';
			return;
		}

		debounceTimer = setTimeout(() => {
			fetch(`autocomplete.php?search=${encodeURIComponent(searchTerm)}`)
				.then(response => response.json())
				.then(data => {
					renderSuggestions(data);
				})
				.catch(error => console.error('Error fetching suggestions:', error));
		}, 300);
	});

	document.addEventListener('click', (e) => {
		if (!searchInput.contains(e.target) && !suggestionsList.contains(e.target)) {
			suggestionsList.style.display = 'none';
		}
	});

	searchInput.addEventListener('focus', () => {
		if (suggestionsList.innerHTML.trim() !== '') {
			suggestionsList.style.display = 'block';
		}
	});

	document.addEventListener('keydown', (e) => {
		if (document.activeElement === searchInput) return;
		if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;

		if (e.key === 'Enter') {
			e.preventDefault();
			searchInput.focus();
		}
		else if (e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
			searchInput.focus();
		}
	});

	searchInput.addEventListener('keydown', (e) => {
		let items = suggestionsList.getElementsByClassName('suggestion-item');

		if (e.key === 'ArrowDown') {
			currentFocus++;
			addActive(items);
		}
		else if (e.key === 'ArrowUp') {
			currentFocus--;
			addActive(items);
		}
		else if (e.key === 'Enter') {
			e.preventDefault();

			if (currentFocus > -1 && items && items[currentFocus]) {
				items[currentFocus].querySelector('a').click();
			}
			else if (e.target.value.trim() !== '') {
				window.location.href = 'recherche.php?search=' + encodeURIComponent(e.target.value);
			}
		}
	});

	function addActive(x) {
		if (!x) return false;
		if (x.length === 0) return false;
		removeActive(x);

		if (currentFocus >= x.length) currentFocus = 0;
		if (currentFocus < 0) currentFocus = (x.length - 1);

		x[currentFocus].classList.add('active');
		x[currentFocus].scrollIntoView({ block: 'nearest' });
	}

	function removeActive(x) {
		for (let i = 0; i < x.length; i++) {
			x[i].classList.remove('active');
		}
	}

	function renderSuggestions(data) {
		suggestionsList.innerHTML = '';
		const { startsWith, contains } = data;

		if (startsWith.length === 0 && contains.length === 0) {
			suggestionsList.style.display = 'none';
			return;
		}
		suggestionsList.style.display = 'block';

		if (startsWith.length > 0) {
			appendItems(startsWith, true);
		}

		if (startsWith.length > 0 && contains.length > 0) {
			const separator = document.createElement('div');
			separator.classList.add('separator');
			separator.textContent = 'Other results';
			suggestionsList.appendChild(separator);
		}

		if (contains.length > 0) {
			appendItems(contains, false);
		}
	}

	function appendItems(items, isStart) {
		items.forEach(item => {
			const div = document.createElement('div');
			div.classList.add('suggestion-item');
			div.innerHTML = `<a href="element.php?id=${item.id}">${highlightMatch(item.name, searchInput.value, isStart)}</a>`;

			div.addEventListener('click', () => {
				window.location.href = `element.php?id=${item.id}`;
			});

			div.addEventListener('mouseenter', function () {
				let allItems = suggestionsList.getElementsByClassName('suggestion-item');
				removeActive(allItems);
				this.classList.add('active');

				for (let i = 0; i < allItems.length; i++) {
					if (allItems[i] === this) {
						currentFocus = i;
						break;
					}
				}
			});
			suggestionsList.appendChild(div);
		});
	}

	function highlightMatch(text, query, isStart) {
		const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

		if (isStart) {
			const regex = new RegExp(`^(${escapedQuery})`, 'i');
			return text.replace(regex, '<strong>$1</strong>');
		} else {
			const regex = new RegExp(`(${escapedQuery})`, 'gi');
			return text.replace(regex, '<strong>$1</strong>');
		}
	}
});