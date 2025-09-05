import { createBackLink, createElement } from "../utilities/utilitiesTemplates.js";
import { navigate } from "../utilities/navigate.js";
import { storedElementValues } from "../utilities/utilitiesTemplates.js";
import allCartItems from "./manageWareHouseItems.js";

export default class addForm {
    constructor({
        title = { submitOption1: 'Форма добавления товаров на склад', submitOption2: 'Форма изменения товара на складе' },
        fields = {
            name: { placeholder: "Название", type: "text" },
            shelf: { placeholder: "Полка", type: "text" },
            weight: { placeholder: "Вес", type: "number" },
            itemArticule: { placeholder: "Артикул", type: "text" },
            itemQuantity: { placeholder: "Количество", type: "number" },
            date: { placeholder: "Дата", type: "date" },

        },
        submitBtn = { submitOption1: 'Добавить товар', submitOption2: 'Изменить товар' }
    }) {
        this.title = title;
        this.fields = fields;
        this.submitBtn = submitBtn;
    }

    createAddForm(containerEl, id) {
        this.currentId = id;
        this.formWrapper = createElement('div', 'warehouse__addCard', '');
        this.formWrapper.classList.add('addCard');
        this.formTitle = createElement('h2', 'addCard__name', '');
        this.addForm = createElement('form', 'addCard__form', '');
        const storedElementById = allCartItems.retrieveItemById(id);
        for (const [key, value] of Object.entries(this.fields)) {
            this[key] = createElement('div', 'custom-input', '');
            const inputEl = createElement('input', 'custom-input__field', '');
            Object.assign(inputEl, {
                type: value.type,
                id: `input-${key}`,
                name: key,
                placeholder: value.placeholder,
                autocomplete: "off",
                value: id ? (storedElementValues(storedElementById, key) ?? '') : ''
            });
            const label = createElement('label', 'custom-input__label', `Заполните поле "${this.fields[key].placeholder}"`);
            label.htmlFor = `input-${key}`;
            const errorMess = createElement('p', 'custom-input__error', '');
            this[key].append(label, inputEl, errorMess);
            this.addForm.append(this[key])
        }


        this.addFormBtn = createElement('button', 'btn', '');
        this.addFormBtn.classList.add('addCard__form__btn');
        this.addFormBtn.type = "submit";

        if (id) {
            this.formTitle.textContent = this.title.submitOption2;
            this.addFormBtn.textContent = this.submitBtn.submitOption2;
            console.log(id);
            console.log(this.addForm);
        } else {
            this.addFormBtn.textContent = this.submitBtn.submitOption1;
            this.formTitle.textContent = this.title.submitOption1;
        }


        this.addForm.append(this.addFormBtn);
        this.formWrapper.append(this.formTitle, this.addForm);
        const backLink = createBackLink();
        containerEl.append(backLink, this.formWrapper);
        this.addValidation();
    }

    addValidation() {
        const validate = new JustValidate(this.addForm, {
            validateBeforeSubmitting: true,
            errorLabelStyle: {},
            errorLabelCssClass: '',
        });

        // перебор всех инпутов
        const allInputs = this.addForm.querySelectorAll('.custom-input__field');

        allInputs.forEach(input => {
            const rules = [
                {
                    rule: 'required',
                    errorMessage: `Поле "${input.placeholder}" не может оставаться пустым!`,
                }
            ];

            if (input.type === 'date') {
                rules.push({
                    rule: 'customRegexp',
                    value: /^(20[0-2][0-9]|2025)-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/,
                    errorMessage: 'Дата должна быть между 2000 и 2025 годами',
                });
            }

            const errorEl = input.parentElement.querySelector('.custom-input__error');
            validate.addField(input, rules, {
                errorsContainer: errorEl,
            });
        });

        // обработка успешной валидации
        validate.onSuccess((e) => {
            e.preventDefault();

            const formData = new FormData(this.addForm);
            const formProps = Object.fromEntries(formData);
            console.log("✅ форма прошла валидацию:", formProps);
            allCartItems.addToStorageOrEdit(formProps, this.currentId);
            navigate("showItems");
        });
    }

}
