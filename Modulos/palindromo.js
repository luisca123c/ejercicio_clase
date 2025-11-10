export const palabra_palindroma = (palabra) => {
    const palabra_invertida  = palabra.split('').reverse().join('').trim();
    return palabra_invertida;
}