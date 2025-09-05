export async function navigate(cardName, options = {}) {
    const appEl = document.querySelector('.warehouse__wrapper');
    appEl.innerHTML = '';

    switch (cardName) {
        case "addToCartRenderForm":
            const addToCartRenderModule = (await import("../components/addToCartRenderForm.js")).default;
            const addToCartRenderForm = new addToCartRenderModule({});
            addToCartRenderForm.createAddForm(appEl, options.id ?? null);
            break
        case "showItems":
            const showItems = await import("../ui/showItems.js");
            showItems.default(appEl);
            break
        default:
            const homePage = (await import("../components/homePage.js")).default;
            const homePageInstance = new homePage({});
            homePageInstance.createHomePage(appEl);

    }
}
