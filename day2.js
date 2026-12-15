// 1. Define the base URL
// 2. Define the endpoint parameter
// 3. Create a getData() function using async/await instead of .then()
//    (Remember to return the data!)
// 4. Create a showProducts() function following the T-C-A-M approach
//    (Targeting, Creating, Appending, Manipulating)
// 5. Add a click event listener to the load button
//    (Remember to make the callback function async)


const url = "https://dummyjson.com/";
const param = "products";

async function getData() {
    const response = await fetch(url + param);
    console.log(response);

    const data = await response.json();
    console.log(data.products);

    return data.products;
}

function showProducts(productsArray, amount = 6) {
    // Targeting
    const container = document.querySelector("#container");

    container.innerHTML = "";

    productsArray.slice(0, amount).forEach(product => {
        // Creating
        const card = document.createElement("div");
        const title = document.createElement("h2");
        const image = document.createElement("img");
        const price = document.createElement("p");

        // Appending
        card.append(title, image, price);
        container.append(card);

        // Manipulating
        card.classList.add("product-card");
        title.textContent = product.title;
        image.src = product.thumbnail;
        image.alt = product.title;
        price.textContent = `$${product.price}`;
    });
}

const button = document.querySelector("#load-button");

button.addEventListener("click", async () => {
    const data = await getData();
    console.log(data);

    showProducts(data);
});