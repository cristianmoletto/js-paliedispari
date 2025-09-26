/* ESERCIZIO 1

Palidroma
Chiedere all’utente di inserire una parola
Creare una funzione per capire se la parola inserita è palindroma
NON USARE SPLIT E REVERSE!!! TUTTO CON CICLO FOR
*/

/**  Funzione is Palindrom
 * @param {string} parola
 * @returns {boolean}
 * 
*/

// const palindroma = isPalindrom("radar")
// console.log(palindroma)


// function isPalindrom(parola){
//     let palindrom = true;
//     for (let i = 0; i < parola.length/2 && palindrom === true; i++){
//         palindrom = parola[i] === parola[parola.length - i - 1];
//     }
//     return palindrom;
// }

/* ESERCIZIO 2

Pari e Dispari
L’utente sceglie pari o dispari e inserisce un numero da 1 a 6.
Generiamo un numero random (sempre da 1 a 6) per il computer (usando una funzione).
Sommiamo i due numeri
Stabiliamo se la somma dei due numeri è pari o dispari (usando una funzione)
Dichiariamo chi ha vinto.
*/


// const sceltaTipo = prompt("Scrivi pari o dispari");
// const numeroScelto = parseInt(prompt("Scrivi un numero da 1 a 6"));
// const randomNumber = getRandomInt(1, 6);

// const somma = numeroScelto + randomNumber;
// const risultato = pariOrDispari(somma);

// let message = "";
// if (risultato === "pari") {
//     message = "Hai vinto!";
// } else {
//     message = "Hai perso";
// }

// console.log(message)

// function getRandomInt(min, max) {
//     const minCeiled = Math.ceil(min);
//     const maxFloored = Math.floor(max);
//     return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
// }

// function pariOrDispari(somma) {
//     if (somma % 2 === 0) {
//         return "pari";
//     } else {
//         return "dispari";
//     }
// }


// Girare una parola con ciclo for

// let word = reverseWord("pecorino");

// function reverseWord (parola) {
    
//     let reversedWord = "";

//     for (let i = parola.length - 1; i >= 0; i--) {
//         reversedWord += parola[i];
//     }

//     console.log(reversedWord)

// }