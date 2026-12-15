/* console.log("Start");
console.log("Middle");
console.log("End");
//after that brioweser addEvewntlIsrtenr() */


//ASYNC

/*  console.log("Start");
 fetch("https://pokeapi.co/api/v2/pokemon/pikachu").then(response => console.log(response));
 console.log("End"); */


const promise = fetch("https://pokeapi.co/api/v2/pokemon/pikachu").then(response => console.log(response) );
console.log(promise);


//Behind the scen fecth key word does:
//create a Promise with status pending
// conslucde the promise with either approved or rejected