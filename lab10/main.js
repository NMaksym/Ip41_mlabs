// ЗАВДАННЯ 1. Ромб із цифр

console.log("Завдання 1");

let inputN = prompt("Введіть розмір ромба:");
let n = Number(inputN);

if (inputN === null || inputN.trim() === "" || isNaN(n) || n <= 0) {
    console.log("Помилка: введіть коректне додатне число!");
} else {
    let romb = "";

    for (let i = 1; i <= n; i++) {
        romb += " ".repeat(n - i);

        for (let j = 1; j <= i; j++) {
            romb += j;
        }
        for (let j = i - 1; j >= 1; j--) {
            romb += j;
        }

        romb += "\n";
    }

    for (let i = n - 1; i >= 1; i--) {
        romb += " ".repeat(n - i);

        for (let j = 1; j <= i; j++) {
            romb += j;
        }
        for (let j = i - 1; j >= 1; j--) {
            romb += j;
        }

        romb += "\n";
    }

    console.log(romb);
}


// ЗАВДАННЯ 2. Числовий ряд та сума

console.log("Завдання 2");

let inputNum = prompt("Введіть кількість елементів n:");
let num = Number(inputNum);

if (inputNum === null || inputNum.trim() === "" || isNaN(num) || num <= 0) {
    console.log("Помилка: введіть коректне додатне число!");
} else {
    let sum = 0;
    let row = "";

    for (let i = 1; i <= num; i++) {
        row += (i === 1) ? "1" : " + 1/" + i;
        sum += 1 / i;
    }

    console.log("Числовий ряд: " + row);
    console.log("Сума ряду: " + sum);
}


// ЗАВДАННЯ 3. Гра Вгадай число

console.log("Завдання 3");

let secret = Math.floor(Math.random() * 20) + 1;
let guess = 0;

while (guess !== secret) {
    let input = prompt("(" + secret + ") Вгадайте число від 1 до 20:");
    if (input === null) break;

    guess = Number(input);

    if (input.trim() === "" || isNaN(guess)) {
        alert("Введіть коректне число!");
    } else if (guess < secret) {
        alert("Загадане число більше!");
    } else if (guess > secret) {
        alert("Загадане число менше!");
    } else {
        alert("Вітаю! Ви вгадали число!");
    }
}