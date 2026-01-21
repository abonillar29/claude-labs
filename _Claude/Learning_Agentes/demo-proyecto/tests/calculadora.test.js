// calculadora.test.js - Tests completos

import {
    sumar,
    restar,
    multiplicar,
    dividir,
    calcularPromedio,
    factorial,
    esPrimo
} from '../src/calculadora.js';

describe('sumar', () => {
    test('suma dos números positivos', () => {
        expect(sumar(2, 3)).toBe(5);
    });

    test('suma números negativos', () => {
        expect(sumar(-2, -3)).toBe(-5);
    });

    test('suma con cero', () => {
        expect(sumar(5, 0)).toBe(5);
        expect(sumar(0, 5)).toBe(5);
    });

    test('suma números decimales', () => {
        expect(sumar(1.5, 2.5)).toBe(4);
    });

    test('lanza error con inputs inválidos', () => {
        expect(() => sumar('a', 1)).toThrow(TypeError);
        expect(() => sumar(1, null)).toThrow(TypeError);
        expect(() => sumar(Infinity, 1)).toThrow(TypeError);
    });
});

describe('restar', () => {
    test('resta dos números positivos', () => {
        expect(restar(5, 3)).toBe(2);
    });

    test('resta con resultado negativo', () => {
        expect(restar(3, 5)).toBe(-2);
    });

    test('resta con cero', () => {
        expect(restar(5, 0)).toBe(5);
        expect(restar(0, 5)).toBe(-5);
    });

    test('resta números negativos', () => {
        expect(restar(-5, -3)).toBe(-2);
    });

    test('lanza error con inputs inválidos', () => {
        expect(() => restar(undefined, 1)).toThrow(TypeError);
    });
});

describe('multiplicar', () => {
    test('multiplica dos números positivos', () => {
        expect(multiplicar(4, 5)).toBe(20);
    });

    test('multiplica por cero', () => {
        expect(multiplicar(5, 0)).toBe(0);
        expect(multiplicar(0, 5)).toBe(0);
    });

    test('multiplica números negativos', () => {
        expect(multiplicar(-3, 4)).toBe(-12);
        expect(multiplicar(-3, -4)).toBe(12);
    });

    test('multiplica por uno', () => {
        expect(multiplicar(7, 1)).toBe(7);
    });

    test('lanza error con inputs inválidos', () => {
        expect(() => multiplicar({}, 1)).toThrow(TypeError);
    });
});

describe('dividir', () => {
    test('divide dos números positivos', () => {
        expect(dividir(10, 2)).toBe(5);
    });

    test('división con resultado decimal', () => {
        expect(dividir(7, 2)).toBe(3.5);
    });

    test('divide números negativos', () => {
        expect(dividir(-10, 2)).toBe(-5);
        expect(dividir(-10, -2)).toBe(5);
    });

    test('divide cero entre un número', () => {
        expect(dividir(0, 5)).toBe(0);
    });

    test('lanza error al dividir por cero', () => {
        expect(() => dividir(10, 0)).toThrow('No se puede dividir por cero');
    });

    test('lanza error al dividir cero por cero', () => {
        expect(() => dividir(0, 0)).toThrow('No se puede dividir por cero');
    });

    test('lanza error con inputs inválidos', () => {
        expect(() => dividir('10', 2)).toThrow(TypeError);
    });
});

describe('calcularPromedio', () => {
    test('calcula promedio de array con números positivos', () => {
        expect(calcularPromedio([2, 4, 6])).toBe(4);
    });

    test('calcula promedio de array con un elemento', () => {
        expect(calcularPromedio([5])).toBe(5);
    });

    test('calcula promedio con números negativos', () => {
        expect(calcularPromedio([-2, 0, 2])).toBe(0);
    });

    test('calcula promedio con decimales', () => {
        expect(calcularPromedio([1.5, 2.5, 3])).toBeCloseTo(2.333, 2);
    });

    test('lanza error con array vacío', () => {
        expect(() => calcularPromedio([])).toThrow('El array no puede estar vacío');
    });

    test('lanza error si no es un array', () => {
        expect(() => calcularPromedio('123')).toThrow(TypeError);
        expect(() => calcularPromedio(null)).toThrow(TypeError);
    });

    test('lanza error si el array contiene valores no numéricos', () => {
        expect(() => calcularPromedio([1, 'dos', 3])).toThrow(TypeError);
    });
});

describe('factorial', () => {
    test('factorial de 0 es 1', () => {
        expect(factorial(0)).toBe(1);
    });

    test('factorial de 1 es 1', () => {
        expect(factorial(1)).toBe(1);
    });

    test('factorial de 5 es 120', () => {
        expect(factorial(5)).toBe(120);
    });

    test('factorial de 10', () => {
        expect(factorial(10)).toBe(3628800);
    });

    test('lanza error con número negativo', () => {
        expect(() => factorial(-1)).toThrow(RangeError);
        expect(() => factorial(-5)).toThrow('El factorial no está definido para números negativos');
    });

    test('lanza error con número no entero', () => {
        expect(() => factorial(3.5)).toThrow(TypeError);
        expect(() => factorial('5')).toThrow(TypeError);
    });
});

describe('esPrimo', () => {
    test('0 no es primo', () => {
        expect(esPrimo(0)).toBe(false);
    });

    test('1 no es primo', () => {
        expect(esPrimo(1)).toBe(false);
    });

    test('2 es primo', () => {
        expect(esPrimo(2)).toBe(true);
    });

    test('3 es primo', () => {
        expect(esPrimo(3)).toBe(true);
    });

    test('4 no es primo', () => {
        expect(esPrimo(4)).toBe(false);
    });

    test('números primos grandes', () => {
        expect(esPrimo(97)).toBe(true);
        expect(esPrimo(101)).toBe(true);
        expect(esPrimo(7919)).toBe(true);
    });

    test('números compuestos', () => {
        expect(esPrimo(100)).toBe(false);
        expect(esPrimo(81)).toBe(false);
    });

    test('números negativos no son primos', () => {
        expect(esPrimo(-5)).toBe(false);
        expect(esPrimo(-1)).toBe(false);
    });

    test('lanza error con número no entero', () => {
        expect(() => esPrimo(3.5)).toThrow(TypeError);
        expect(() => esPrimo('7')).toThrow(TypeError);
    });
});
