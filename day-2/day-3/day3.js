const Mouse = {
    id: 1,
    title: "Mouse",
    price: 1500,
    category: "accessories",
    thumbnail: "mouse.webp"
};
const Keyboard = {
    id: 2,
    title: "Keyboard",
    price: 2500,
    category: "accessories",
    thumbnail: "keyboard.webp"
};
const Laptop = {
    id: 5,
    title: "Laptop",
    price: 50000,
    category: "Electronics",
    thumbnail: "laptop.webp"
};
const Mobile = {
    id: 6,
    title: "Mobile",
    price: 25000,
    category: "Electronics",
    thumbnail: "mobile.webp"
};
const Headphone = {
    id: 4,
    title: "Headphone",
    price: 5000,
    category: "Electronics",
    thumbnail: "photo1.webp"
};
const Monitor = {
    id: 3,
    title: "Monitor",
    price: 75000,
    category: "Electronics",
    thumbnail: "photo3.webp"
};

const products = [Mouse, Keyboard, Monitor, Headphone, Laptop, Mobile];
const container = document.getElementById("container");
const search = document.getElementById("search");

function renderProducts(products) {
    const cards = products.map(product => `
        <div class="card">
            <img src="${product.thumbnail}" alt="${product.title}">
            <h3>${product.title}</h3>
            <h4>${product.id}</h4>
            <p>${product.price}</p>
            <p>${product.category}</p>
        </div>
    `);


    container.innerHTML = cards.join("");
}function findValue() {
    const userInput = search.value.trim().toLowerCase();
    renderProducts(products.filter(product => product.title.toLowerCase().includes(userInput)));
}

search.add
EventListener("input", findValue);
renderProducts(products);
let 
for (let i = 0; i < products.length; i++) {
    const element = products[i];
}
console.log(name)