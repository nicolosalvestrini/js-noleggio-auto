const giorniNoleggio = parseInt(prompt("Quanti giorni vuoi nolleggiare l'auto?"));
const eta = parseInt(prompt("Qaunti anni hai?"))

let costoNoleggio = giorniNoleggio * 45.0;

if (eta<25) {
    costoNoleggio *= 0.75;
} else if (eta>65) {
    costoNoleggio *= 0.70;
} else {
}

const prezzoFinale = costoNoleggio.toFixed(2);
console.log (`Il noleggio costerà ${prezzoFinale}`)