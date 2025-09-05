import allCartItems from "../components/manageWareHouseItems.js";
import { createElement, createBackLink } from "../utilities/utilitiesTemplates.js";
import { navigate } from "../utilities/navigate.js";
import DeleteWindow from "../components/confirmDeleteWindow.js";
import paginationItems from "../components/pagination.js";

export default function renderTable(containerEl) {
    const tableWrapper = createElement('div', 'warehouse__inner', '');
    const table = createElement('table', 'warehouse__table', '');
    const paginationBar = createElement('ul', 'pagination', '');
    const SearchForm = renderSearchForm(paginationBar);
    table.classList.add('stock-table');
    const theader = renderTableHeader();
    const tbody = createElement('tbody', 'stock-table__body', '');
    updatePagination(allCartItems.addedToCart, tbody, paginationBar);
    table.append(theader);
    table.append(tbody);
    addTableListeners(table, paginationBar);
    const backLink = createBackLink();
    tableWrapper.append(SearchForm, table, paginationBar);
    containerEl.append(backLink, tableWrapper);
}

function renderSearchForm(paginationBar) {
    const SearchForm = createElement('form', 'warehouse__search-form', '');
    SearchForm.classList.add('search-form');
    formSubmit(SearchForm, paginationBar);

    const SearchFormBtn = createElement('button', 'search-form__btn', '');
    SearchFormBtn.type = 'submit';
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("search-form__icon");
    svg.setAttribute("width", "36");
    svg.setAttribute("height", "36");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "images/sprite.svg#icon-search");
    svg.appendChild(use);
    SearchFormBtn.append(svg);

    const SearchFormInput = createElement('div', 'search-form__input', '');
    SearchFormInput.classList.add('custom-input')
    const inputEl = createElement('input', 'custom-input__field', '');
    inputEl.name = "element-find";
    SearchFormInput.append(inputEl);


    SearchForm.append(SearchFormInput, SearchFormBtn);
    return SearchForm;
}

function renderTableHeader() {
    const headerRow = createElement('thead', 'stock-table__head', '');
    const headers = ['№', 'Название', 'Полка', 'Вес', 'Артикул', 'Остаток', 'Дата', 'Управление'];
    headers.forEach((header, index) => {
        const th = createElement('th', 'stock-table__cell', '');
        th.setAttribute('data-id', header);
        th.classList.add('stock-table__cell--head');
        const tableCellWrapper = createElement('div', 'stock-table__cell-wrapper', '');
        let tableHeadCellName = createElement('span', 'stock-table__cell-name', header);
        tableCellWrapper.append(tableHeadCellName);

        if (index !== 0 && index !== 7) {
            const arrowBtnUp = createElement('button', 'stock-table__filterBtn', '▲');
            arrowBtnUp.type = "button";
            arrowBtnUp.classList.add('stock-table__filterBtn--up');

            const arrowBtnDown = createElement('button', 'stock-table__filterBtn', '▼');
            arrowBtnDown.type = "button";
            arrowBtnDown.classList.add('stock-table__filterBtn--down');

            tableCellWrapper.append(arrowBtnUp, arrowBtnDown);
        }

        th.append(tableCellWrapper);
        headerRow.append(th);
    });
    return headerRow;

}

function renderTableRows(allCartItem, index) {
    const tableRow = createElement('tr', 'stock-table__row', '');
    tableRow.setAttribute('data-id', allCartItem.id);
    const order = ['index', 'name', 'shelf', 'weight', 'itemArticule', 'itemQuantity', 'date', 'edit'];
    order.forEach(key => {
        const tableCell = createElement('td', 'stock-table__cell', '');
        let tableCellWrapper = createElement('div', 'stock-table__cell-wrapper', '');
        if (key === 'date') {
            const rawDate = allCartItem['date'];
            const formattedDate = rawDate
                ? `${rawDate.split('-')[2]}.${rawDate.split('-')[1]}.${rawDate.split('-')[0]}`
                : '';
            tableCellWrapper.textContent = formattedDate;
        } else if (key === 'index') {
            tableCellWrapper.textContent = `${index + 1}.`;
        } else if (key == 'edit') {
            const editBtn = addButtons('stock-table__btn--edit', 'Изменить');
            const delBtn = addButtons('stock-table__delete-btn--del', 'Удалить');
            tableCellWrapper.append(editBtn, delBtn);
        }
        else {
            tableCellWrapper.textContent = allCartItem[key] ?? '';
        }
        tableCell.append(tableCellWrapper);
        tableRow.append(tableCell);
    });
    return tableRow;
}

function renderTableBody(obj, tbody) {
    const objToRender = paginationItems.paginate(obj);
    tbody.innerHTML = '';
    objToRender.forEach((item, index) => {
        const globalIndex = (paginationItems.currentPage - 1) * paginationItems.itemsPerPage + index;
        const row = renderTableRows(item, globalIndex);
        tbody.append(row);
    });


}

function updatePagination(obj, tbody, paginationBar) {
    paginationBar.innerHTML = '';
    const totalPages = paginationItems.totalPages(obj);
    for (let i = 0; i < totalPages; i++) {
        const li = createElement('li', 'pagination__item', '');
        const pagBtn = createElement('button', 'pagination__btn', '');
        pagBtn.textContent = i + 1;
        pagBtn.type = 'button';
        if (i === 0) pagBtn.classList.add('pagination__btn--active');
        pagBtn.addEventListener('click', (e) => {
            paginationBar.querySelector('.pagination__btn--active')?.classList.remove('pagination__btn--active');
            e.currentTarget.classList.add('pagination__btn--active');
            paginationItems.currentPage = i + 1;
            renderTableBody(obj, tbody);
        });
        li.append(pagBtn);
        paginationBar.append(li)
    }
    renderTableBody(obj, tbody);
}

function addButtons(cl, bname) {
    const btn = createElement('button', 'btn', bname);
    btn.classList.add('btn--small', 'stock-table__btn', cl);
    return btn;
}

function addTableListeners(table, paginationBar) {
    table.addEventListener('click', (e) => {
        const targetBtn = e.target;
        handleDeletEditBtns(targetBtn);
        handleArrowBtns(targetBtn, paginationBar);
    });
}


function handleDeletEditBtns(targetBtn) {
    const tableBtn = targetBtn.closest('.stock-table__btn');
    if (!tableBtn) return;
    const itemId = Number(tableBtn.closest('.stock-table__row').dataset.id);
    if (tableBtn.classList.contains('stock-table__btn--edit')) {
        navigate("addToCartRenderForm", { id: itemId });
    } else {
        const modal = new DeleteWindow({});
        modal.createDeleteWindow(itemId);
    }
}

function handleArrowBtns(targetBtn, paginationBar) {
    const arroWBtn = targetBtn.closest('.stock-table__filterBtn');
    if (!arroWBtn) return;
    const sortedItemsList = allCartItems.sortItems(arroWBtn);
    const tableBody = document.querySelector('.stock-table__body');
    updatePagination(sortedItemsList, tableBody, paginationBar);

}


function formSubmit(SearchForm, paginationBar) {
    SearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(SearchForm);
        const elementToSearch = Object.fromEntries(formData)['element-find'];
        let foundItems;
        if (elementToSearch === '') {
            foundItems = allCartItems.addedToCart;
        } else {
            foundItems = allCartItems.findItems(elementToSearch);
        }
        const tbody = document.querySelector('.stock-table__body');
        paginationItems.currentPage = 1;
        updatePagination(foundItems, tbody, paginationBar)
        SearchForm.reset();

    });
}
