import { navigate } from "./navigate.js";
function createElement(type, className, text) {
    const el = document.createElement(type);
    el.classList.add(className);
    el.textContent = text;
    return el
}

function createBackLink() {
    const backLink = createElement('a', 'warehouse__back-link', 'На главную');
    backLink.href = "#";

    backLink.addEventListener('click', (e) => {
        e.preventDefault();
        navigate();
    });


    return backLink;
}

function storedElementValues(item, key) {
    return item[key];
}


export {
    createElement,
    createBackLink,
    storedElementValues,
}
