// ЗАВДАННЯ 1. Функція для обчислення суми чисел від 1 до n
function calculateSum(n) {
    if (typeof n !== "number" || isNaN(n) || n < 1) {
        return 0;
    }

    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}

console.log("Завдання 1:", calculateSum(5)); 


// ЗАВДАННЯ 2. Функціональний вираз (Function Expression) для множення двох чисел
const multiply = function(a, b) {
    return a * b;
};

console.log("Завдання 2:", multiply(4, 6)); 


// ЗАВДАННЯ 3. Стрілкова функція (Arrow Function) для піднесення до степеня
const power = (a, b) => a ** b;

console.log("Завдання 3:", power(2, 3)); 


// ЗАВДАННЯ 4. Рекурсивна функція для обчислення суми гармонічного ряду
function harmonicSeries(n) {
    if (typeof n !== "number" || isNaN(n) || n < 1) {
        return 0;
    }
    if (n === 1) {
        return 1;
    }
    return 1 / n + harmonicSeries(n - 1);
}

console.log("Завдання 4:", harmonicSeries(4));


// ЗАВДАННЯ 5. Функція-замикання (Closure) для створення множника
function createMultiplier(multiplier) {
    return function(number) {
        return number * multiplier;
    };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log("Завдання 5 (double):", double(5)); 
console.log("Завдання 5 (triple):", triple(5)); 


// ЗАВДАННЯ 6*. Використання функції processSet(set, callback)
function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}

// Приклад використання:
const numbersSet = new Set([1, 2, 3, 4, 5]);

// 1. Виведення кожного елемента множини в консоль
console.log("Завдання 6 (виведення елементів):");
processSet(numbersSet, (num) => {
    console.log("Елемент множини:", num);
});

// 2. Підрахунок суми елементів множини через колбек
let setSum = 0;
processSet(numbersSet, (num) => {
    setSum += num;
});
console.log("Завдання 6 (сума елементів Set):", setSum); 