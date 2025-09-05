import { createElement } from "../utilities/utilitiesTemplates.js";
import { navigate } from "../utilities/navigate.js";

export default class HomePage {
    constructor({
        title = 'Главная страница',
        text = 'Пожалуйста, выберите опцию ниже',
        options = { button1: "Посмотреть", button2: "Добавить" }
    }) {
        this.title = title;
        this.text = text;
        this.options = options;
    }

    createHomePage(containerEl) {
        this.homePageWrapper = createElement('div', 'welcome-card', '');
        this.homePageTitle = createElement('h2', 'welcome-card__title', this.title);
        this.homePageText = createElement('p', 'welcome-card__text', this.text);
        this.btnWrapper = createElement('div', 'welcome-card__btn-wrapper', '');
        this.btn1 = createElement('button', 'btn', this.options.button1);
        this.btn1.type = 'button';
        this.btn1.classList.add('welcome-card__button', 'welcome-card__button--view');
        this.btn2 = createElement('button', 'btn', this.options.button2);
        this.btn2.type = 'button';
        this.btn2.classList.add('welcome-card__button', 'welcome-card__button--add');
        this.btnWrapper.append(this.btn1, this.btn2);
        this.homePageWrapper.append(this.homePageTitle, this.homePageText, this.btnWrapper);
        containerEl.append(this.homePageWrapper);
        this.addListeners();
    }

    addListeners() {
        this.homePageWrapper.addEventListener('click', (e) => {
            const btn = e.target.closest('.btn');
            if (!btn) return;
            if (btn == this.btn1) navigate("showItems");
            if (btn == this.btn2) navigate("addToCartRenderForm");
        });
    }
}
