//targte input filed and get a number-done
const searchField= document.querySelector("#search-input")

//create fuction with 2 paramet (the number) that makes the api call

async function getSinglePokemon( urlPokemon = "https://pokeapi.co/api/v2/pokemon", pokemonNumber,) {
  fetch(urlPokemon + "/" + pokemonNumber)
  .then(response=> response.json())
  .then(data=>{
    console.log(data)
    renderPokemon(data)

  } )
  .catch(error=> console.log(error))
}

//attach this fucntion to an event
searchField.addEventListener("input", (event)=> {
  getSinglePokemon(undefined, event.target.value)
})

function renderPokemon(pokemonObject) {
  const targetContainer= document.querySelector("#container")
  const newDiv= document.createElement("div")
  targetContainer.append(newDiv)
  newDiv.innerHTML = `
  <h1> ${pokemonObject.name} </h1>
  <h1> ${pokemonObject.base_experience} </h1>
  <h1> ${pokemonObject.id} </h1>
  <img src=${pokemonObject.sprites.front_default} />
  `
}




















/* async function getPokemons() {
  fetch(url)
  .then(response=>  response.json())
  .then(data=>{
    data.results.forEach(pokemon=>{
    const targetContainer= document.querySelector("#container")
    const newDiv= document.createElement("div")
    targetContainer.append(newDiv)
    newDiv.textContent = pokemon.name
    })}
  )
  .catch(error=> console.log(error))
}

getPokemons() */
















/* console.log("Start");
 fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
   .then(response => console.log(response));
 console.log("End"); */
// 1. Fetch returns a Promise, not the data.

/* const promise = fetch(url);
console.log(promise);
 */

// 2. Asynchronous execution
/*
console.log("Start");

fetch(url).then(response => console.log(response));

console.log("End");
*/

// 3. Inspect the Response object

/* fetch(url).then(response => {
  console.log(response.status);
  console.log(response.ok);
}); */


// 4. Parse JSON and chain promises

/* fetch(url)
  .then(response => response.json())
  .then(data => console.log(data));
 */

// 5. Handle rejected promises

/* fetch(url)
  .then(response => response.json())
  .then(data => console.log(data.results))
  .catch(error => console.error(error));
 */

/* 
fetch(url)
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    return response.json();
  })
  .then(data => console.log(data.results))
  .catch(error => console.error(error));

*/

// ==========================================
// DAY 2 — ASYNC/AWAIT AND THE DOM
// ==========================================

// 6. The same request using async/await
/*
async function getPokemon() {
  const response = await fetch(url);
  const data = await response.json();

  console.log(data.results);
}

getPokemon();
*/

// 7. Return data from an async function
/*
async function getPokemon() {
  const response = await fetch(url);
  const data = await response.json();

  return data.results;
}

getPokemon().then(pokemon => console.log(pokemon));
*/

// 8. Display Pokémon names
/*
async function renderPokemon() {
  const response = await fetch(url);
  const data = await response.json();

  container.replaceChildren();

  data.results.forEach(pokemon => {
    const card = document.createElement("div");

    card.classList.add("card");
    card.textContent = pokemon.name;

    container.append(card);
  });
}

renderPokemon();
*/

// 9. Fetch one Pokémon and display its image
/*
async function showPokemon(name) {
  const response = await fetch(`${url}/${encodeURIComponent(name)}`);
  const pokemon = await response.json();

  renderCard(pokemon);
}

showPokemon("pikachu");
*/

// 10. Fetch on button click
/*
loadButton.addEventListener("click", async () => {
  const response = await fetch(`${url}/pikachu`);
  const pokemon = await response.json();

  renderCard(pokemon);
});
*/

// 11. Fetch based on user input
/*
searchForm.addEventListener("submit", async event => {
  event.preventDefault();

  const name = searchInput.value.trim().toLowerCase();

  if (!name) return;

  const response = await fetch(`${url}/${encodeURIComponent(name)}`);
  const pokemon = await response.json();

  renderCard(pokemon);
});
*/

// ==========================================
// DAY 3 — ERROR HANDLING
// ==========================================

// 12. HTTP errors do not automatically reject fetch()
/*
fetch(`${url}/not-a-pokemon`)
  .then(response => console.log(response.status, response.ok))
  .catch(error => console.error(error));
*/

// 13. Check response.ok and use try/catch/finally
/*
async function searchPokemon(name) {
  try {
    statusMessage.textContent = "Loading...";
    container.replaceChildren();

    const response = await fetch(`${url}/${encodeURIComponent(name)}`);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const pokemon = await response.json();

    renderCard(pokemon);

    statusMessage.textContent = "Pokémon found!";

  } catch (error) {
    statusMessage.textContent = "Could not load Pokémon.";
    console.error(error);

  } finally {
    console.log("Request finished");
  }
}

searchForm.addEventListener("submit", async event => {
  event.preventDefault();

  const name = searchInput.value.trim().toLowerCase();

  if (!name) return;

  const button = searchForm.querySelector("button");
  button.disabled = true;

  try {
    await searchPokemon(name);
  } finally {
    button.disabled = false;
  }
});
*/

// ==========================================
// ADVANCED — OPTIONAL
// ==========================================

// 14. Promise.all()
/*
async function loadDetails() {
  const names = ["pikachu", "bulbasaur", "squirtle"];

  const pokemon = await Promise.all(names.map(async name => {
    const response = await fetch(`${url}/${name}`);

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    return response.json();
  }));

  console.log(pokemon);
}

loadDetails().catch(console.error);
*/

// ==========================================
// HELPER FUNCTION — DOM MANIPULATION
// ==========================================

// Helper for steps 9–13
function renderCard(pokemon) {
  container.replaceChildren();

  const card = document.createElement("article");
  card.classList.add("card");

  const title = document.createElement("h2");
  title.textContent = pokemon.name;

  card.append(title);

  if (pokemon.sprites.front_default) {
    const image = document.createElement("img");

    image.src = pokemon.sprites.front_default;
    image.alt = pokemon.name;

    card.append(image);
  }

  container.append(card);
}
