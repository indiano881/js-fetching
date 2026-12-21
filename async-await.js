//1.find an api -(read the docs) 
//2.declare as const at least root of the api
const rootUrl= "https://dummyjson.com/products"
const loadButton = document.querySelector("#load-button")
const searchInput= document.querySelector("#search-input")
const targetContainer = document.querySelector("#container")

let placeholderProducts = [];
//3.create function that fetc data and console log

//5.add new logic (better if it is a new fucntion) to display the products
const renderCards = (productsArray) => {
    targetContainer.innerHTML = ""
    productsArray.forEach(singleProduct=> {
        //T C A I
        const productCard = document.createElement("div")
        targetContainer.append(productCard)
        productCard.textContent = singleProduct.title
    })
}

const getData = async (url) => {
    try {
        const response = await fetch(url);
        const data = await response.json()
        console.log(data.products)
        placeholderProducts=data.products
        renderCards(data.products)
    } catch (error) {
        console.log(error)
    }
     
}
//4.connect the fetching function into a clicke evnt
loadButton.addEventListener("click", ()=> {
    console.log("Click")
    getData(rootUrl)
})

//6. input filed and today we do not refetch we store in t an array and filet filter the placeholder array 
searchInput.addEventListener("input", (event)=> {
    console.log(event.target.value)
    console.log(placeholderProducts)
    let filteredProducts = placeholderProducts.filter((item)=> item.title.toLowerCase().includes(event.target.value))
    renderCards(filteredProducts)
})




