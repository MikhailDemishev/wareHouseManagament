import { createElement } from "../utilities/utilitiesTemplates.js";
import { navigate } from "../utilities/navigate.js";
import allCartItems from "./manageWareHouseItems.js";


export default class DeleteWindow {
    constructor({
        text = 'Вы действительно желаете удалить позицию со склада?',
        options = { button1: "Да", button2: "Нет" }
    }) {
        this.text = text;
        this.options = options;
    }

    createDeleteWindow(id) {
        const main = document.querySelector('main');
        this.windowConfirmOuterWrapper = createElement('div', 'window-confirm__outer-wrapper', '');
        this.windowConfirmInnerWrapper = createElement('div', 'window-confirm__inner-wrapper', '');
        this.windowConfirmWindow = createElement('div', 'window-confirm', '');
        this.windowConfirmText = createElement('p', 'window-confirm__text', this.text);
        this.btnWrapper = createElement('div', 'window-confirm__btn-wrapper', '');
        this.btn1 = createElement('button', 'btn', this.options.button1);
        this.btn1.type = 'button';
        this.btn1.classList.add('window-confirm__button', 'window-confirm__button--yes');
        this.btn2 = createElement('button', 'btn', this.options.button2);
        this.btn2.type = 'button';
        this.btn2.classList.add('window-confirm__button', 'window-confirm__button--no');

        this.btnWrapper.append(this.btn1, this.btn2);
        this.windowConfirmWindow.append(this.windowConfirmText, this.btnWrapper);
        this.windowConfirmInnerWrapper.append(this.windowConfirmWindow);

        this.addListeners(id);

        this.windowConfirmOuterWrapper.append(this.windowConfirmInnerWrapper);
        main.append(this.windowConfirmOuterWrapper);

        requestAnimationFrame(() => {
            this.windowConfirmOuterWrapper.classList.add('is-active');
        });

    }

    addListeners(id) {
        this.windowConfirmWindow.addEventListener('click', (e) => {
            const btn = e.target.closest('.btn');
            if (!btn) return;
            if (btn == this.btn1) {
                allCartItems.delItem(id)
                this.close();
                navigate("showItems");
            }
            if (btn == this.btn2) this.close();
        });
    }

    close() {
        if (!this.windowConfirmOuterWrapper) return;
        this.windowConfirmOuterWrapper.classList.remove('is-active');
        setTimeout(() => {
            this.windowConfirmOuterWrapper?.remove();
            this.windowConfirmOuterWrapper = null;
        }, 300);
    }


}
