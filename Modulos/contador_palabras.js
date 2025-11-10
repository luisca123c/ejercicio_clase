export const contador_palabras = (palabra) => {
    let palabras = palabra.split(" ");
    return palabras.length;
}
export const contar_vocal = (palabra) => {
    let contadores = {
        a: 0,
        e: 0,
        i: 0,
        o: 0,
        u: 0,
        total_vocales: 0
    }
    const textomin = palabra.toLowerCase();
    for (let i = 0; i < palabra.length; i++) {
        const char = textomin[i];
        switch (char) {
            case 'a':
                contadores.a++;
                contadores.total_vocales++;
                break;
            case 'e':
                contadores.e++;
                contadores.total_vocales++;
                break;
            case 'i':
                contadores.i++;
                contadores.total_vocales++;
                break;
            case 'o':
                contadores.o++;
                contadores.total_vocales++;
                break;  
            case 'u':
                contadores.u++;
                contadores.total_vocales++;
                break;
        }
    }
    return contadores;
}

