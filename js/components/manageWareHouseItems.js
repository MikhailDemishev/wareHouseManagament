import wareHouseItem from "./wareHouseItem.js";

class wareHouseAll {
    #allWareHouseItems = JSON.parse(localStorage.getItem('item') || '[]');
    addToStorageOrEdit(formProps, currentId) {
        if (currentId) {
            this.#allWareHouseItems = this.#allWareHouseItems.map(item =>
                item.id === currentId ? { ...formProps, id: currentId } : item
            );
        } else {
            const newId = Date.now();
            const newItem = new wareHouseItem({
                ...formProps,
                id: newId
            });
            this.#allWareHouseItems.push(newItem);
            console.log(this.#allWareHouseItems);
        }
        this.#save();
    }

    retrieveItemById(itemId) {
        this.found = this.#allWareHouseItems.find((item) => item.id == itemId);
        return this.found;
    }

    delItem(itemId) {
        this.#allWareHouseItems = this.#allWareHouseItems.filter((item) => item.id !== +itemId);
        this.#save();
    }

    sortItems(arroWBtn) {
        const columnMap = {
            "Название": "name",
            "Полка": "shelf",
            "Вес": "weight",
            "Артикул": "itemArticule",
            "Дата": "date"
        };
        const sortUpBtn = arroWBtn.classList.contains('stock-table__filterBtn--up');
        const columnName = arroWBtn.closest('.stock-table__cell--head').dataset.id;
        const key = columnMap[columnName];
        const sorted = [...this.#allWareHouseItems].sort((a, b) => {
            if (key === "weight") {
                return sortUpBtn
                    ? (a[key]) - (b[key])
                    : (b[key]) - (a[key])
            }
            if (key === "date") {
                return sortUpBtn
                    ? new Date(a[key]) - new Date(b[key])
                    : new Date(b[key]) - new Date(a[key])
            }
            return sortUpBtn
                ? String(a[key]).localeCompare(String(b[key]), "ru", { numeric: true })
                : String(b[key]).localeCompare(String(a[key]), "ru", { numeric: true })
        });
        return sorted;

    }

    get addedToCart() {
        return this.#allWareHouseItems;
    }

    findItems(elementToSearch) {
        const query = String(elementToSearch).toLowerCase();

        const allFound = this.#allWareHouseItems.filter(item =>
            Object.keys(item)
                .filter(key => key !== 'id' && key !== 'index')
                .some(key =>
                    String(item[key]).toLowerCase().includes(query) ||
                    (/^\d{4}-\d{2}-\d{2}$/.test(String(item[key])) &&
                        new Date(item[key])
                            .toLocaleDateString("ru-RU")
                            .toLowerCase()
                            .includes(query))
                )
        );
        return allFound;
    }


    #save() {
        localStorage.setItem('item', JSON.stringify(this.#allWareHouseItems));
    }
}

const allCartItems = new wareHouseAll();
export default allCartItems;
