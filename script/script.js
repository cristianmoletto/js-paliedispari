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

const palindroma = isPalindrom("onorarono")
console.log(palindroma)

function isPalindrom (parola) {    

    let palindrom = false;

    for (let i=0; i<parola.length/2; i++){
        palindrom = parola[i] === parola[parola.length-i-1];
    }

    return palindrom
}


/* ESERCIZIO 2

Pari e Dispari
L’utente sceglie pari o dispari e inserisce un numero da 1 a 6.
Generiamo un numero random (sempre da 1 a 6) per il computer (usando una funzione).
Sommiamo i due numeri
Stabiliamo se la somma dei due numeri è pari o dispari (usando una funzione)
Dichiariamo chi ha vinto.
*/