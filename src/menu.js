export function loadMenu() {
    const container = document.createElement('div');
    container.className = 'menu-container';

    const appetizerCard = document.createElement('div');
    appetizerCard.className = 'appetizer card';
    const appetizerTitle = document.createElement('h2');
    appetizerTitle.textContent = 'Appetizer';

    const appetizerList = [ 'Bruschetta', 'Stuffed Mushrooms', 'Deviled Eggs', 'Spring Rolls', 'Caprese Skewers', 'Mini Quiches', 'Spinach and Artichoke Dip', 'Meatballs', 'Shrimp Cocktail', 'Potato Skins']
    const appetizerListContainer = document.createElement('ul');
    appetizerList.forEach(item => {
        const appetizer = document.createElement('li');
        appetizer.textContent = item;
        appetizerListContainer.appendChild(appetizer);
    });

    const mainDishCard = document.createElement('div');
    mainDishCard.className = 'main-dish card';
    const mainDishTitle = document.createElement('h2');
    mainDishTitle.textContent = 'Main Dish';

    const mainDishList = ["Grilled Salmon", "Roast Chicken", "Beef Stroganoff", "Spaghetti Carbonara", "Chicken Alfredo", "Lamb Chops", "Vegetable Stir-Fry", "BBQ Ribs", "Lasagna", "Fish Tacos"];
    const mainDishListContainer = document.createElement('ul');
    mainDishList.forEach(item => {
        const mainDish = document.createElement('li');
        mainDish.textContent = item;
        mainDishListContainer.appendChild(mainDish);
    });

    const dessertCard = document.createElement('div');
    dessertCard.className = 'dessert card';
    const dessertTitle = document.createElement('h2');
    dessertTitle.textContent = 'Dessert';

    const dessertList = ["Chocolate Cake", "Cheesecake", "Tiramisu", "Apple Pie", "Brownies", "Panna Cotta", "Creme Brulee", "Lemon Tart", "Macarons", "Ice Cream Sundae"];
    const dessertListContainer = document.createElement('ul');
    dessertList.forEach(item => {
        const dessert = document.createElement('li');
        dessert.textContent = item;
        dessertListContainer.appendChild(dessert);
    });

    const drinksCard = document.createElement('div');
    drinksCard.className = 'drinks card';
    const drinksTitle = document.createElement('h2');
    drinksTitle.textContent = 'Drinks';

    const drinksList = ["Coffee", "Tea", "Lemonade", "Mojito", "Smoothie", "Hot Chocolate", "Iced Tea", "Margarita", "Milkshake", "Sparkling Water"];
    const drinksListContainer = document.createElement('ul');
    drinksList.forEach(item => {
        const drinks = document.createElement('li');
        drinks.textContent = item;
        drinksListContainer.appendChild(drinks);
    });


    drinksCard.append(drinksTitle, drinksListContainer);
    dessertCard.append(dessertTitle, dessertListContainer);
    mainDishCard.append(mainDishTitle, mainDishListContainer);
    appetizerCard.append(appetizerTitle, appetizerListContainer);
    container.append(appetizerCard, mainDishCard, dessertCard, drinksCard);

    return container;
}