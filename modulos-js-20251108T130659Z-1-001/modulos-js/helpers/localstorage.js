function guardarlocalStorage(llave, valor) {
    localStorage.setItem(llave, JSON.stringify(valor))
}

function consultarLocalStorage(llave) {
    return JSON.parse(localStorage.getItem(llave))
}

function eliminarLocarStorage(llave) {
    localStorage.removeItem(llave)
}

export { guardarlocalStorage, consultarLocalStorage, eliminarLocarStorage }