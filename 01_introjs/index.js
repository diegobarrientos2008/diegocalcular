// es un comentario de una sola linea


// esto es un comentario de varias lineas de ejemplo //


//variables: es un espacio en la memoria para declarar variables 
let nombre = "pepe"

// let: palabra reservada para declarar variables

//funcion para imrpimir en consola
console.log(nombre);

// funcion: bloques de codigo que se pueden reutilizar
function name (params) {

}
//1. funcion nativa de javaScript
function arquero(){
    // todo lo que el arquero hace va aca
    console.log("el arquero se pone los guantes");
    console.log("mi nombre es" + nombre);
}

//se ejecuta la funcion cuando la llamamos 
arquero();
//2. funcion con parametros
// variables
let numerouno=50;
let numerodos=30;
function calcular(a,b,) {
 //creamos una variable llamada suma
 let suma = a + b;    
}

//ejecutamos la funcion calcular
calcular(numerouno, numerodos);

//3. funciones de ventana
//3.1 funcion de alerta
alert("tenes que pagar el GAS que se te vencio")
//3.2 funcion de configuracion
confirm("¿ estas seguro de que queres continuar?")
//3.3 prompt: intrduce datos por teclado
prompt("¿cual es tu edad?");