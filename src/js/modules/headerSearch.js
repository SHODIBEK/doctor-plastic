/**
 * Модуль "Поиск в шапке": десктоп — открытие по лупе, закрытие крестиком, кликом вне панели и по Esc;
 * мобильный — крестик очищает запрос. Подсказки и «Ничего не найдено» переключает бэкенд
 */
const init = () => {
	const header = document.querySelector('[data-header]');
	const search = header && header.querySelector('[data-header-search]');

	if (!search) {
		return;
	}

	const openButton = header.querySelector('[data-header-search-open]');
	const input = search.querySelector('[data-header-search-input]');
	const clear = search.querySelector('[data-header-search-clear]');
	const desktop = window.matchMedia('(min-width: 1299px)');

	const setOpen = (open) => {
		header.classList.toggle('is-search', open);
		openButton.setAttribute('aria-expanded', open ? 'true' : 'false');
	};

	const close = () => {
		setOpen(false);
		openButton.focus();
	};

	// Крестик виден, только когда поле заполнено; у пустого поля подсказок нет
	const update = () => {
		clear.hidden = !input.value;

		if (!input.value) {
			search.querySelector('[data-header-search-results]').classList.add('is-hidden');
			search.querySelector('[data-header-search-empty]').classList.add('is-hidden');
		}
	};

	openButton.addEventListener('click', () => {
		setOpen(true);
		input.focus();
	});

	header.querySelectorAll('[data-header-search-close]').forEach((button) => {
		button.addEventListener('click', close);
	});

	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape' && header.classList.contains('is-search')) {
			// Esc в поле type="search" стирает запрос
			event.preventDefault();
			close();
		}
	});

	desktop.addEventListener('change', () => setOpen(false));

	input.addEventListener('input', update);
	clear.addEventListener('click', () => {
		input.value = '';
		update();
		input.focus();
	});
	clear.hidden = !input.value;
};

export default {init};
