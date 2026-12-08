
const url = "https://pokeapi.co/api/v2/pokemon/pikachu";
fetch(url).then(response=> console.log(response.json()));

fetch("https://pokeapi.co/api/v2/pokemon")
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.log(error));