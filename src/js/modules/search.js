/**
 * Модуль "Поиск": крестик виден, только когда поле заполнено. По клику очищает запрос,
 * прячет выдачу и «Ничего не найдено», показывает подсказку. Сам поиск — на стороне бэкенда
 */
const init = () => {
	document.querySelectorAll('[data-search]').forEach((search) => {
		const input = search.querySelector('[data-search-input]');
		const clear = search.querySelector('[data-search-clear]');

		const update = () => {
			clear.hidden = !input.value;
		};

		input.addEventListener('input', update);
		clear.addEventListener('click', () => {
			input.value = '';
			update();
			search.querySelector('[data-search-results]').classList.add('is-hidden');
			search.querySelector('[data-search-empty]').classList.add('is-hidden');
			search.querySelector('[data-search-hint]').classList.remove('is-hidden');
			input.focus();
		});
		update();
	});
};

export default {init};
