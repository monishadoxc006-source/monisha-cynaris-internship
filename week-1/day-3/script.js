
// DAY 3: JavaScript ES6+ BASICS

// 1. ARRAY OF PRODUCTS
const products = [
    { name: "Lipstick", price: 500, category: "Beauty" },
    { name: "Face Wash", price: 300, category: "Skincare" },
    { name: "Perfume", price: 1200, category: "Beauty" },
    { name: "Moisturizer", price: 400, category: "Skincare" },
    { name: "Sunscreen", price: 600, category: "Skincare" }
];


// 2. ARROW FUNCTION
const greet = (name) => {
    return `Welcome, ${name}!`;
};

console.log(greet("Monisha"));


// 3. TEMPLATE LITERALS
products.forEach((product) => {
    console.log(`${product.name} costs ₹${product.price}`);
});


// 4. ARRAY DESTRUCTURING
const [firstProduct, secondProduct] = products;

console.log("First Product:", firstProduct.name);
console.log("Second Product:", secondProduct.name);


// 5. OBJECT DESTRUCTURING
const { name, price } = products[0];

console.log("Product Name:", name);
console.log("Product Price:", price);


// 6. FILTER METHOD
const affordableProducts = products.filter(
    (product) => product.price <= 500
);

console.log("Affordable Products:", affordableProducts);


// 7. MAP METHOD
const productNames = products.map(
    (product) => product.name
);

console.log("Product Names:", productNames);


// 8. REDUCE METHOD
const totalPrice = products.reduce(
    (total, product) => total + product.price, 0
);

console.log("Total Product Value: ₹" + totalPrice);


// 9. INTERACTIVE COMPONENT USING EVENT LISTENERS

const button = document.getElementById("showProducts");
const output = document.getElementById("output");

button.addEventListener("click", () => {

    output.innerHTML = "";

    products.forEach((product) => {
        output.innerHTML += `
            <div class="product">
                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>
                <p>Category: ${product.category}</p>
            </div>
        `;
    });

});
