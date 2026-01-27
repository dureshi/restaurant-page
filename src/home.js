export function loadHome() {
    const container = document.createElement("div");
    container.className = 'home-container';

    const imgContainer = document.createElement("img");
    imgContainer.src = "https://images.wsj.net/im-65599456?width=1280&size=1.501";

    const textArea = document.createElement("div");
    textArea.className = 'text-area';
    
    const establishText = document.createElement("h3");
    establishText.textContent = "ESTABLISHED 2025";

    const restaurantName = document.createElement("h1");
    restaurantName.textContent = "My Restaurant";

    const description = document.createElement("p");
    description.textContent = "This restaurant is just a trial on what i can do with the dom and this paragraph doesn't make sense so please don't read it.";

    textArea.append(establishText, restaurantName, description);
    container.append(textArea, imgContainer);

    return container;
}