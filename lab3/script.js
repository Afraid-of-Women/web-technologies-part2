function task1() {
    let count = 0;
    let sum = 0;
    let a = 0;
    let b = 1;

    while (count < 10) {
        sum += a;

        let next = a + b;
        a = b;
        b = next;
        
        count++;
    }
    return sum;
}

function task2() {
    let sum = 0;

    for (let i = 2; i <= 1000; i++) {
        let isPrime = true;

        for (let j = 2; j < Math.sqrt(i); j++) {
            if (i % j === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            sum += i;
        }
    }
    return sum;
}

function task3(dayNumber) {
    let dayName;

    switch (dayNumber) {
        case 1:
            dayName = "Понеділок";
            break;
        case 2:
            dayName = "Вівторок";
            break;
        case 3:
            dayName = "Середа";
            break;
        case 4:
            dayName = "Четвер";
            break;
        case 5:
            dayName = "П'ятниця";
            break;
        case 6:
            dayName = "Субота";
            break;
        case 7:
            dayName = "Неділя";
            break;
        default:
            dayName = "Некоректні дані.";
    }
    return dayName;
}

function task4(arrOfStrings) {
    let result = [];

    for (let i = 0; i < arrOfStrings.length; i++) {
        if (arrOfStrings[i].length % 2 !== 0) {
            result.push(arrOfStrings[i]);
        }
    }
    return result;
}

const task5 = (arrOfNumbers) => {
    let result = [];
    for (let i = 0; i < arrOfNumbers.length; i++) {
        result.push(arrOfNumbers[i] + 1);
    }
    return result;
};

function task6(a, b) {
    if (a + b === 10 || a - b === 10 || b - a === 10) {
        return true;
    } else {
        return false;
    }
}

console.log("Завдання 1");
console.log("Сума перших 10 чисел Фібоначчі:", task1());

console.log("Завдання 2");
console.log("Сума простих чисел від 1 до 1000:", task2());

console.log("Завдання 3");
console.log("День 3:", task3(3));
console.log("День 8:", task3(8));

console.log("Завдання 4");
const testStrings = ["яблуко", "банан", "груша", "квітка", "айва"];
console.log("Вхідний масив рядків:", testStrings);
console.log("Рядки з непарною довжиною:", task4(testStrings));

console.log("Завдання 5");
const testNumbers = [5, 10, 15, 20];
console.log("Вхідний масив чисел:", testNumbers);
console.log("Масив, де кожен елемент + 1:", task5(testNumbers));

console.log("Завдання 6");
console.log("Числа 7 і 3 (сума 10):", task6(7, 3));
console.log("Числа 25 і 15 (різниця 10):", task6(25, 15));
console.log("Числа 4 і 2 (нічого):", task6(4, 2));