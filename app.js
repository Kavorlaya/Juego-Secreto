let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = []
let numeroMaximo = 10;
//console.log(numeroSecreto);
//hacemos un console.log para ver que está funcionando ok:


//función para reemplazar el texto del título y del párrafo
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    //console.log(intentos);
    
    if (numeroDeUsuario == numeroSecreto){
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        //document.querySelector('#reiniciar').setAttribute('disabled', false);

    }else{
        //Si el usuario no acertó
        if (numeroDeUsuario < numeroSecreto){
        asignarTextoElemento('p', 'El número a acertar es mayor');
        }else{
        asignarTextoElemento('p', 'El número a acertar es menor');
        }
        intentos++;
        limpiarCaja();
    } 
    return;
}

function limpiarCaja(){
    /*
    let valorCaja = document.querySelector('#valorUsuario');
    valorCaja.value = '';
    */

    //opción más performante que lo comentado arriba:
    document.querySelector('#valorUsuario').value = '';
}

function condicionesIniciales(){

//Asigno mensajes de inicio de partida

    asignarTextoElemento('h1','Super Juego del número secreto');
// es para reemplazar el siguiente código:
/*
let titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego del número secreto';
*/

    asignarTextoElemento('p', `Elige un número del 1 al ${numeroMaximo}`);
//Código que se reemplazó:
/*
let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Ingresa un número del 1 al 10';
*/

//Generar numero aleatorio
    numeroSecreto = generarNumeroSecreto();

//Reinicio la cantidad de intentos
    intentos = 1;

}

function reiniciarJuego(){
    //limpiar la caja
    limpiarCaja();

    //indicar mensaje de inicio de juego, Generar numero aleatorio y Reinicio la cantidad de intentos
    condicionesIniciales();

    //Dejar el botón nuevamente deshabilitado
    document.querySelector('#reiniciar').setAttribute('disabled', true);
}

condicionesIniciales();

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    //preguntar si todos los números ya fueron sorteados
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');

    } else {

        //si el numero generado está en la lista de numeros, entonces no lo elijo
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            //se llama a sí mismo para generar un nuevo número aleatorio.
            //recursividad, se llama a sí misma la función.
            return generarNumeroSecreto();

        } else {
            //si el número no está, se puede usar para jugar
            //lo agrego al array
            listaNumerosSorteados.push(numeroGenerado);
            //lo devuelvo para jugar con él
            return numeroGenerado;


        }
    }   
    
}


