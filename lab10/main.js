
// ЗАВДАННЯ 1. Ромб із цифр

console.log("Завдання 1");

let n = Number(prompt("Введіть розмір ромба:"));

let romb = "";

for (let i = 1; i <= n; i++) {
    romb += " ".repeat(n - i);

    for (let j = 1; j <= i; j++) {
        romb += j + " ";
    }

    romb += "\n";
}

for (let i = n - 1; i >= 1; i--) {
    romb += " ".repeat(n - i);

    for (let j = 1; j <= i; j++) {
        romb += j + " ";
    }

    romb += "\n";
}

console.log(romb);


// ЗАВДАННЯ 2. Числовий ряд та сума

console.log("Завдання 2");

let num = Number(prompt("Введіть кількість елементів n:"));

let sum = 0;
let row = "";

for (let i = 1; i <= num; i++) {
    row += i + " ";
    sum += i;
}

console.log("Числовий ряд: " + row);
console.log("Сума ряду: " + sum);


// ЗАВДАННЯ 3. Гра Вгадай число

console.log("Завдання 3");

let secret = Math.floor(Math.random() * 20) + 1;
let guess = 0;

while (guess !== secret) {

    guess = Number(prompt("Вгадайте число від 1 до 20:"));

    if (guess < secret) {
        alert("Загадане число більше!");
    }
    else if (guess > secret) {
        alert("Загадане число менше!");
    }
    else {
        alert("Вітаю! Ви вгадали число!");
    }
}
