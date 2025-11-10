export const comprobar_numero = (numero) => {
    if (typeof numero === "number" && numero >= 0 && Number.isInteger(numero)) {
        return true;
    } else {
        return false;
    }   
}