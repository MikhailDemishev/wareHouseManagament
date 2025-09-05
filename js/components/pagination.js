import { createElement } from "../utilities/utilitiesTemplates.js";

class Pagination {
    constructor({ currentPage = 1, itemsPerPage = 3 } = {}) {
        this._currentPage = currentPage;  // храним тут
        this.itemsPerPage = itemsPerPage;
    }

    set currentPage(page) {
        if (typeof page === 'number' && page > 0) {
            this._currentPage = page;
        }
    }

    get currentPage() {
        return this._currentPage;
    }

    totalPages(items) {
        return Math.ceil(+items.length / this.itemsPerPage)
    }

    paginate(items) {
        const start = (this._currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        return items.slice(start, end)
    }
}

const paginationItems = new Pagination({});
export default paginationItems;
