let titulo = document.querySelector ('h1');
titulo.innerHTML = "Hora del Desafio";

function botonConsola (){
    console.log ('El botón fue clicado');
}

function botonPrompt() {
    let ciudad = prompt("Por favor, ingresa el nombre de una ciudad de Brasil:");
    alert("Estuve en " + ciudad + " y me acordé de ti.");
}

function botonAlerta() {
    alert ("Yo amo JS");
}

function botonSuma() {
    let primerNumero = parseInt(prompt('Digite el primer numero'));
    let segunNumero = parseInt(prompt('Digite el segundo numero'));
    let resultado = primerNumero + segunNumero;
    alert(`${primerNumero} + ${segunNumero} = ${resultado}`)
}