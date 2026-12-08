
const url = "https://pokeapi.co/api/v2/pokemon";
const container = document.querySelector("#container");
const statusMessage = document.querySelector("#status");
const loadButton = document.querySelector("#load-button");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");

// ==========================================
// DAY 1 — FETCH AND PROMISES
// ==========================================

// EXERCISE 1 — Your first fetch
// Call fetch(url), store the result and log it.
// What type of object is returned?



// EXERCISE 2 — Asynchronous execution
// Log "Start".
// Make a fetch request using .then().
// Log "End".
// Predict the order before running the code.



// EXERCISE 3 — Response object
// Log the HTTP status and response.ok inside .then().



// EXERCISE 4 — JSON
// Use two .then() calls to parse JSON.
// Log data.results.



// EXERCISE 5 — Working with API data
// Loop through data.results.
// Log each Pokémon name.



// EXERCISE 6 — Handling errors
// Add .catch() to handle rejected promises.
// Test by going offline in the browser Network tab.
// Restore connectivity after testing.



// ==========================================
// DAY 2 — ASYNC/AWAIT AND THE DOM
// ==========================================

// EXERCISE 7 — Async/await
// Rewrite exercise 4 using an async function and await.



// EXERCISE 8 — Returning data
// Return data.results from your async function.
// Call the function and access the returned data.



// EXERCISE 9 — DOM manipulation
// Create a card for every Pokémon using:
// - createElement()
// - classList
// - textContent
// - append()
// Display the cards in #container.



// EXERCISE 10 — Individual Pokémon
// Fetch /pokemon/pikachu.
// Display its name and front_default sprite.
// Remember: the base URL already ends with /pokemon.



// EXERCISE 11 — Events
// Make the Load Pokémon button display the list
// from exercise 9.
// Clear previous results before rendering again.



// EXERCISE 12 — Dynamic endpoints
// Use the search form to fetch a Pokémon by name.
// Prevent the form from reloading the page.
// Normalize the input with trim() and toLowerCase().



// ==========================================
// DAY 3 — ERROR HANDLING
// ==========================================

// EXERCISE 13 — HTTP errors
// Fetch a Pokémon that does not exist.
// Inspect response.status and response.ok.
// Does fetch automatically reject?



// EXERCISE 14 — Try/catch
// Add response.ok, throw new Error(),
// and try/catch to your search.
// Show a friendly error message in #status.



// EXERCISE 15 — Loading state
// Display a loading message.
// Disable the search button while waiting.
// Use finally to enable the button again,
// even if the request fails.



// EXERCISE 16 — Debugging and security
// Open the Network tab.
// Inspect the request URL, status and response.
// Explain why a private API key must never
// be placed in frontend JavaScript.



// ==========================================
// FINAL CHALLENGE — POKEMON EXPLORER
// ==========================================

// Combine exercises 9, 11, 12, 14 and 15.
//
// Add Pokémon types and height to the detail card.
// Make sure repeated searches do not duplicate
// old results.



// ==========================================
// ADVANCED — OPTIONAL
// ==========================================

// EXERCISE 17 — Promise.all()
// Fetch details for three Pokémon in parallel
// using Promise.all().
// Display a card for each result and handle errors.


