/* 
function exampleFunction () {
    console.log("Old way of doing a fucntion")
}

const arrowExampleFnc = () => {
    console.log("arrow functions")
} */


const monopoly = {
    "Mediterranean Avenue": {
        price: 60,
        rent: 2,
        fine: 0,
        color: "brown",
        owned: false
    },
    "Baltic Avenue": {
        price: 60,
        rent: 4,
        fine: 0,
        color: "brown",
        owned: false
    },
    "Oriental Avenue": {
        price: 100,
        rent: 6,
        fine: 0,
        color: "lightblue",
        owned: false
    },
    "Boardwalk": {
        price: 400,
        rent: 50,
        fine: 0,
        color: "darkblue",
        owned: false
    },
    "Income Tax": {
        price: 0,
        rent: 0,
        fine: 200,
        color: null,
        owned: false
    }
};

let playersArray= [];
//choosing how manuy players are playing
function decideOrder (numberOfPlayers = 1, playersNamer = "John Doe") {
    for (let i=0; i<numberOfPlayers; i++) {
        playersArray.push(i)
    }
}
    console.log(document.querySelector("#search-input"))
    document.querySelector("#search-input").addEventListener("input", event => {
        let amountPlayers= 0;
        amountPlayers= event.target.value
        decideOrder(amountPlayers)

        console.log(playersArray)
    }
        
    )

   
    

//decodie the order of theplayers







//run the dices 
//check for each spot if - is free to buy (if free fnc to buy) or there is some else house (func to caluclate the amount)
//every turn we need to check if Vicotry or loss()