let a = Number(prompt("Zadej první číslo:"));
let znamenko = prompt("Zadej operaci (+, -, *, /):");
let b = Number(prompt("Zadej druhé číslo:"));
let vysledek;

if (znamenko == "+") {
    vysledek = a + b;
} else if (znamenko == "-") {
    vysledek = a - b;
} else if (znamenko == "*") {
    vysledek = a * b;
} else if (znamenko == "/") {
    vysledek = a / b;
}

alert("Výsledek je: " + vysledek);

