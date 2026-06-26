function findMinMax(arr) {
    let min = arr[0];
    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
        if (arr[i] < min) {
            min = arr[i];
        }
    }

    return "Максимум: " + max + ", Мінімум: " + min;
}

function compareObjects(obj1, obj2) {
    if (obj1.name === obj2.name && obj1.age === obj2.age) {
        return "Об'єкти однакові";
    } else {
        return "Об'єкти різні";
    }
}


function checkInRange(number, min, max) {
    if (number >= min && number <= max) {
        return "Число " + number + " входить в діапазон від " + min + " до " + max;
    } else {
        return "Число " + number + " НЕ входить в діапазон";
    }
}

function toggleBoolean(value) {
    return !value;
}

function getGradeText(grade) {
    if (grade >= 88) {
        return "Відмінно";
    } else if (grade >= 72) {
        return "Добре";
    } else if (grade >= 50) {
        return "Задовільно";
    } else {
        return "Незадовільно";
    }
}

function getSeasonIf(month) {
    if (month === 12 || month === 1 || month === 2) {
        return "Зима";
    } else {
        if (month === 3 || month === 4 || month === 5) {
            return "Весна";
        } else {
            if (month === 6 || month === 7 || month === 8) {
                return "Літо";
            } else {
                if (month === 9 || month === 10 || month === 11) {
                    return "Осінь";
                } else {
                    return "Некоректний номер місяця";
                }
            }
        }
    }
}

function getSeasonTernary(month) {
    return (month === 12 || month === 1 || month === 2) ? "Зима" :
           (month === 3 || month === 4 || month === 5) ? "Весна" :
           (month === 6 || month === 7 || month === 8) ? "Літо" :
           (month === 9 || month === 10 || month === 11) ? "Осінь" : 
           "Некоректний номер місяця";
}

function runTask() {
    console.log("1. Оператори порівняння:");
    let numbers = [5, 12, 3, 8, 21, 1];
    console.log("Масив чисел:", numbers);
    console.log(findMinMax(numbers));

    let user1 = { name: "Іван", age: 20 };
    let user2 = { name: "Іван", age: 20 };
    let user3 = { name: "Богдан", age: 19 };
    console.log("Порівняння user1 і user2:", compareObjects(user1, user2));
    console.log("Порівняння user1 і user3:", compareObjects(user1, user3));
    console.log("\n");

    console.log("2. Логічні оператори:");
    console.log(checkInRange(15, 10, 20));
    console.log(checkInRange(5, 10, 20));
    
    let boolCheck = true;
    console.log("Початковий стан світла:", boolCheck);
    console.log("Перемкнули (NOT):", toggleBoolean(boolCheck));
    console.log("\n");

    console.log("3. Умовні розгалуження:");
    console.log("Оцінка 82:", getGradeText(82));
    console.log("Оцінка 45:", getGradeText(45));

    console.log("Сезон для 5-го місяця (через if):", getSeasonIf(5));
    console.log("Сезон для 11-го місяця (через ?):", getSeasonTernary(11));

}