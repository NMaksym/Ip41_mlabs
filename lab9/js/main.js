// ЗАВДАННЯ 1. Hoisting

console.log("ЗАВДАННЯ 1");

console.log(a);
var a = 10;
console.log(a); 

try {
    console.log(b);
} catch (error) {
    console.log("ReferenceError: b ще не ініціалізована");
}
let b = 20;
console.log(b); 

try {
    console.log(c);
} catch (error) {
    console.log("ReferenceError: c ще не ініціалізована");
}
const c = 30;
console.log(c); 


// ЗАВДАННЯ 2. Область видимості змінних

console.log("ЗАВДАННЯ 2");

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }

    console.log(x); 

    try {
        console.log(y);
    } catch (error) {
        console.log("ReferenceError: y недоступна");
    }

    try {
        console.log(z);
    } catch (error) {
        console.log("ReferenceError: z недоступна");
    }
}

testScope();


// ЗАВДАННЯ 3. Приведення типів

console.log("ЗАВДАННЯ 3");

console.log(5 + "5");     
console.log("5" - 2);       
console.log(true + false);  
console.log(null + 1);      
console.log(undefined + 1); 
console.log(0 == false);   
console.log(0 === false);  


// ЗАВДАННЯ 4. Робота з об'єктами та const

console.log("ЗАВДАННЯ 4");

const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";

console.log(person);

Object.freeze(person);

person.age = 40;
person.city = "London";

console.log(person);

try {
    person = { name: "Alice", age: 25 };
} catch (error) {
    console.log("TypeError: неможливо переприсвоїти const");
}


// ЗАВДАННЯ 5. Функція визначення типу даних

console.log("ЗАВДАННЯ 5");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));      
console.log(checkType("Hello")); 
console.log(checkType(null));    
console.log(checkType(true));    
console.log(checkType(undefined));
console.log(checkType({}));       
console.log(checkType([]));    
