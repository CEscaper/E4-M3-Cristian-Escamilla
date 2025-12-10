// Ingreso de valores
let nombre = prompt("Ingresa tu nombre:");
let apellido = prompt("Ingresa tu apellido:");

// Modificación de los nombres
let nombreInicial = nombre.slice(0, 1).toLowerCase();   // primera letra del nombre
let apellidoInicial = apellido.slice(0, 3).toLowerCase(); // primeras 3 letras del apellido

// Numero aleatorio de dos digitos
let numeroRandom = Math.floor(Math.random() * 90) + 10; 
 
// Ensamblaje del resultado
let nombreUsuario = nombreInicial + apellidoInicial + numeroRandom;

// Muestra en consola
console.log("Tu nuevo nombre de usuario es: " + nombreUsuario);