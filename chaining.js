const arrayWords = ["HI", "my", "name", "IS", "DavIDE"];
//the goal is to dipslay as a string with H in hi as capital and D as Davide capital letter ,
// rest mut be lowercase and we need to add spacing within woirds
console.log(arrayWords.join(" - ").toLowerCase())

const firstCapitatLetter= arrayWords.join(" ").toLowerCase().charAt(0)
console.log(firstCapitatLetter.toUpperCase())
const DLetter = arrayWords.join(" ").toLowerCase().charAt(14)
console.log(DLetter .toUpperCase())

const finalString= firstCapitatLetter
    .toUpperCase() +
arrayWords
    .join(" ")
    .toLowerCase()
    .slice(1, 14) +
DLetter
    .toUpperCase() +
arrayWords
    .join(" ")
    .toLowerCase()
    .slice(15, 21)

 console.log(finalString)