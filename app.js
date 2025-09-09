// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


// Creo un array donde se van a guardar los nombres de los posibles ganadores
const nombres = [];


// traigo el input ul de lista de amigos
let listaAmigos = document.getElementById("listaAmigos");
// traigo el input que salta cuando hay un ganador
let resultadoGanador = document.getElementById("resultado");
// traigo el input del placeholder del nombre
let nombreInput = document.getElementById("amigo");


// funcion para agregar un amigo al array de nombres
function agregarAmigo() {
    let nombre = nombreInput.value.trim() // elimino los espacios en blanco
    

    // valido que el texto ingresado sea SOLO texto (string)
    if (nombre.trim() === "" || !/^[a-zA-Z\s]+$/.test(nombre)) {
        alert("Ingrese un nombre válido (solo letras)")
        return;
    }

    // valido que el nombre no este repetido en el array
    let nombreRepetido = nombres.some(n => n.toLowerCase() === nombre.toLowerCase())
        if(nombreRepetido) {
            alert("Error. Ese nombre ya esta en la lista")
            return;
        }
    
    
    // pusheo el nombre al array
    nombres.push(nombre);
    // llamo a la funcion actualizar lista asi se actualiza el listado de amigos
    actualizarLista();
    // reseteo el campo del input para una mejor experiencia del usuario
    nombreInput.value = "";
    
}

// funcion para actualizar lista
function actualizarLista() {
    listaAmigos.innerHTML = ""; // vaciamos la lista de amigos

    // recorro todo el array de nombres con un for y por cada indice se crea un LI con el nombre del amigo
    for(let i = 0; i < nombres.length; i++) {
        const li = document.createElement("li");
        li.textContent = nombres[i]
        listaAmigos.appendChild(li)
    }
}

// funcion sortear amigo
function sortearAmigo() {
    // Verifico primero que hayan nombres para sortear
    if(nombres.length === 0){
        resultadoGanador.textContent = "No hay nombres para sortear"
    }

    // creamos un calculo random que calcula un numero random multiplicado por el valor del length del array nombres
    let indexGanador = Math.floor(Math.random() * nombres.length);

    // guardamos en variable el ganador
    let ganadorFinal = nombres[indexGanador]

    // lo mostramos en el text.content del input ganador
    resultadoGanador.textContent = "El ganador es: " + ganadorFinal;

    // reseteamos todo
    listaAmigos.innerHTML = "";
    nombres.length = 0;
    nombreInput.value = "";

}


