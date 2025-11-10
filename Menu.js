import { primos } from "./Modulos/primos.js";
import { contador_palabras, contar_vocal } from "./Modulos/contador_palabras.js";
import { palabra_palindroma } from "./Modulos/palindromo.js";
let opcion= parseInt(prompt("Menú de opciones:\n1. Mostrar los primeros 10 números primos.\n2. Contador de palabras \n3. Saber si una palabra es palindroma \nSeleccione una opción:"));
if (opcion === 1) 
    {
        let cont= 0;
        let i= 2;
        while (true) {
            let primo = primos(i);
            if (primo) {
                alert(`${i} es el numero primo numero: ${cont+1}.`);
                cont++;
            }
            else {
                alert(`${i} no es un número primo.`);
            }
            if (cont == 10) {
                break;
            }
            i++;
        }
    }
else if (opcion === 2)
    {
        let palabra = prompt("Ingrese una palabra:");
        let letras_palabra = contador_palabras(palabra);
        let contadores_vocal = contar_vocal(palabra);
        alert(`La palabra ${palabra} tiene ${letras_palabra} palabras.\nCantidad de vocales:\na: ${contadores_vocal.a}\ne: ${contadores_vocal.e}\ni: ${contadores_vocal.i}\no: ${contadores_vocal.o}\nu: ${contadores_vocal.u}\nTotal de vocales: ${contadores_vocal.total_vocales}`);
    }
else if (opcion === 3)
    {
        let palabra = prompt("Ingrese una palabra:");
        let palabra_invertida = palabra_palindroma(palabra);
        if (palabra.toLowerCase().trim() === palabra_invertida.toLowerCase().trim()) {
            alert(`La palabra ${palabra} es palíndroma.`);
        }
        else {
            alert(`La palabra ${palabra} no es palíndroma.`);
        }
    }