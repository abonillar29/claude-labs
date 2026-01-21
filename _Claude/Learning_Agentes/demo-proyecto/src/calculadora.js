/**
 * @fileoverview Librería de utilidades matemáticas
 * @module calculadora
 */

/**
 * Valida que un valor sea un número finito
 * @param {*} value - Valor a validar
 * @param {string} name - Nombre del parámetro para el mensaje de error
 * @throws {TypeError} Si el valor no es un número finito
 */
function validarNumero(value, name) {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
        throw new TypeError(`${name} debe ser un número finito`);
    }
}

/**
 * Suma dos números
 * @param {number} a - Primer sumando
 * @param {number} b - Segundo sumando
 * @returns {number} La suma de a y b
 * @throws {TypeError} Si los argumentos no son números
 */
export function sumar(a, b) {
    validarNumero(a, 'a');
    validarNumero(b, 'b');
    return a + b;
}

/**
 * Resta dos números
 * @param {number} a - Minuendo
 * @param {number} b - Sustraendo
 * @returns {number} La diferencia entre a y b
 * @throws {TypeError} Si los argumentos no son números
 */
export function restar(a, b) {
    validarNumero(a, 'a');
    validarNumero(b, 'b');
    return a - b;
}

/**
 * Multiplica dos números
 * @param {number} a - Primer factor
 * @param {number} b - Segundo factor
 * @returns {number} El producto de a y b
 * @throws {TypeError} Si los argumentos no son números
 */
export function multiplicar(a, b) {
    validarNumero(a, 'a');
    validarNumero(b, 'b');
    return a * b;
}

/**
 * Divide dos números
 * @param {number} a - Dividendo
 * @param {number} b - Divisor
 * @returns {number} El cociente de a entre b
 * @throws {TypeError} Si los argumentos no son números
 * @throws {Error} Si el divisor es cero
 */
export function dividir(a, b) {
    validarNumero(a, 'a');
    validarNumero(b, 'b');
    if (b === 0) {
        throw new Error('No se puede dividir por cero');
    }
    return a / b;
}

/**
 * Calcula el promedio de un array de números
 * @param {number[]} numeros - Array de números
 * @returns {number} El promedio de los números
 * @throws {TypeError} Si el argumento no es un array o contiene valores no numéricos
 * @throws {Error} Si el array está vacío
 */
export function calcularPromedio(numeros) {
    if (!Array.isArray(numeros)) {
        throw new TypeError('El argumento debe ser un array');
    }
    if (numeros.length === 0) {
        throw new Error('El array no puede estar vacío');
    }

    let suma = 0;
    for (let i = 0; i < numeros.length; i++) {
        validarNumero(numeros[i], `numeros[${i}]`);
        suma += numeros[i];
    }
    return suma / numeros.length;
}

/**
 * Calcula el factorial de un número entero no negativo
 * @param {number} n - Número entero no negativo
 * @returns {number} El factorial de n
 * @throws {TypeError} Si el argumento no es un entero
 * @throws {RangeError} Si el argumento es negativo
 */
export function factorial(n) {
    if (!Number.isInteger(n)) {
        throw new TypeError('El argumento debe ser un número entero');
    }
    if (n < 0) {
        throw new RangeError('El factorial no está definido para números negativos');
    }
    if (n === 0) {
        return 1;
    }
    return n * factorial(n - 1);
}

/**
 * Determina si un número es primo
 * @param {number} num - Número a evaluar
 * @returns {boolean} true si el número es primo, false en caso contrario
 * @throws {TypeError} Si el argumento no es un entero
 */
export function esPrimo(num) {
    if (!Number.isInteger(num)) {
        throw new TypeError('El argumento debe ser un número entero');
    }
    if (num < 2) {
        return false;
    }
    if (num === 2) {
        return true;
    }
    if (num % 2 === 0) {
        return false;
    }
    const limite = Math.sqrt(num);
    for (let i = 3; i <= limite; i += 2) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}
