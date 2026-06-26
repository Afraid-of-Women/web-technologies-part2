function task1() {
    console.log("Завдання 1");
    let fruits = ["банан", "яблуко", "апельсин", "груша", "ківі"];
    console.log("Початковий масив:", fruits);

    fruits.pop();
    console.log("1. Після видалення останнього:", fruits);

    fruits.unshift("ананас");
    console.log("2. Після додавання на початок:", fruits);

    fruits.sort();
    fruits.reverse();
    console.log("3. Зворотній алфавітний порядок:", fruits);

    let appleIndex = fruits.indexOf("яблуко");
    console.log("4. Індекс елемента 'яблуко':", appleIndex);
}

function task2() {
    console.log("Завдання 2");
    let colors = ["червоний", "синій", "зелений", "темно-синій", "жовтий", "світло-синій"];
    console.log("1. Початковий масив кольорів:", colors);

    let shortest = colors[0];
    let longest = colors[0];
    
    for (let i = 1; i < colors.length; i++) {
        if (colors[i].length < shortest.length) {
            shortest = colors[i];
        }
        if (colors[i].length > longest.length) {
            longest = colors[i];
        }
    }
    console.log("2. Найкоротший:", shortest, "Найдовший:", longest);

    colors = colors.filter(color => color.includes("синій"));
    console.log("3. Тільки зі словом 'синій':", colors);

    let joinedString = colors.join(", ");
    console.log("4-5. Рядок через кому:", joinedString);
}

function task3() {
    console.log("Завдання 3");
    let employees = [
        { name: "Олена", age: 28, position: "тестувальник" },
        { name: "Андрій", age: 34, position: "розробник" },
        { name: "Богдан", age: 22, position: "розробник" },
        { name: "Дмитро", age: 40, position: "менеджер" }
    ];
    console.log("1. Початковий масив працівників:", employees);

    employees.sort((a, b) => a.name.localeCompare(b.name));
    console.log("2. Відсортовано за ім'ям:", employees);

    let developers = employees.filter(emp => emp.position === "розробник");
    console.log("3. Тільки розробники:", developers);

    employees = employees.filter(emp => emp.age <= 35);
    console.log("4. Після видалення старших за 35:", employees);

    employees.push({ name: "Сергій", age: 25, position: "HR" });
    console.log("5. Оновлений масив:", employees);
}

function task4() {
    console.log("Завдання 4");
    let students = [
        { name: "Марія", age: 19, course: 2 },
        { name: "Олексій", age: 21, course: 4 },
        { name: "Іван", age: 20, course: 3 },
        { name: "Анна", age: 18, course: 1 }
    ];
    console.log("1. Початковий масив студентів:", students);

    students = students.filter(student => student.name !== "Олексій");
    console.log("2. Після видалення Олексія:", students);

    students.push({ name: "Денис", age: 22, course: 3 });
    console.log("3. Після додавання Дениса:", students);

    students.sort((a, b) => b.age - a.age);
    console.log("4. Відсортовано за віком:", students);

    let student3rdCourse = students.find(student => student.course === 3);
    console.log("5. Студент 3-го курсу:", student3rdCourse);
}

function task5() {
    console.log("Завдання 5");
    let numbers = [1, 2, 3, 4, 5, 6];
    console.log("Початковий масив чисел:", numbers);

    let squared = numbers.map(num => num * num);
    console.log("1. Квадрати чисел:", squared);

    let evens = numbers.filter(num => num % 2 === 0);
    console.log("2. Лише парні:", evens);

    let sum = numbers.reduce((acc, curr) => acc + curr, 0);
    console.log("3. Сума всіх елементів:", sum);

    let extraNumbers = [7, 8, 9, 10, 11];
    numbers = numbers.concat(extraNumbers);
    console.log("4. Масив після об'єднання:", numbers);

    numbers.splice(0, 3);
    console.log("5. Після видалення перших 3-х елементів:", numbers);
}

function libraryManagement() {
    console.log("Завдання 6");
    let books = [
        { title: "Кобзар", author: "Тарас Шевченко", genre: "Поезія", pages: 400, isAvailable: true },
        { title: "Тигролови", author: "Іван Багряний", genre: "Пригоди", pages: 300, isAvailable: false },
        { title: "Захар Беркут", author: "Іван Франко", genre: "Повість", pages: 250, isAvailable: true }
    ];
    console.log("1. Початкова бібліотека:", books);

    function addBook(title, author, genre, pages) {
        let newBook = { title: title, author: author, genre: genre, pages: pages, isAvailable: true };
        books.push(newBook);
    }

    function removeBook(title) {
        books = books.filter(book => book.title !== title);
    }

    function findBooksByAuthor(author) {
        return books.filter(book => book.author === author);
    }

    function toggleBookAvailability(title, isBorrowed) {
        let book = books.find(book => book.title === title);
        if (book) {
            book.isAvailable = !isBorrowed;
        }
    }

    function sortBooksByPages() {
        books.sort((a, b) => a.pages - b.pages);
    }

    function getBooksStatistics() {
        let totalBooks = books.length;
        let availableBooks = books.filter(book => book.isAvailable).length;
        let borrowedBooks = totalBooks - availableBooks;
        
        let totalPages = books.reduce((acc, book) => acc + book.pages, 0);
        let averagePages = totalBooks > 0 ? Math.round(totalPages / totalBooks) : 0;

        return {
            totalBooks: totalBooks,
            availableBooks: availableBooks,
            borrowedBooks: borrowedBooks,
            averagePages: averagePages
        };
    }

    addBook("Intermezzo", "Михайло Коцюбинський", "Новела", 120);
    console.log("2. Після додавання 'Intermezzo':", books);

    removeBook("Захар Беркут");
    console.log("3. Після видалення 'Захар Беркут':", books);

    console.log("4. Пошук книг автора 'Іван Багряний':", findBooksByAuthor("Іван Багряний"));

    toggleBookAvailability("Кобзар", true);
    console.log("5. Після того, як 'Кобзар' взяли:", books);

    sortBooksByPages();
    console.log("6. Сортування за сторінками:", books);

    console.log("7. Статистика бібліотеки:", getBooksStatistics());
}

function task7() {
    console.log("Завдання 7");
    let student = {
        name: "Владислав",
        age: 20,
        course: 3
    };
    console.log("1. Початковий студент:", student);

    student.subjects = ["Програмування", "Бази даних", "Алгоритми"];
    delete student.age;

    console.log("4. Оновлений об'єкт:", student);
}

task1();
task2();
task3();
task4();
task5();
libraryManagement();
task7();