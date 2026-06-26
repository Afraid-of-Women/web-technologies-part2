let showColon = true;

function updateClock() {
    let now = new Date();
    
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    if (hours < 10) hours = "0" + hours;
    if (minutes < 10) minutes = "0" + minutes;
    if (seconds < 10) seconds = "0" + seconds;

    let separator = showColon ? ":" : " ";
    showColon = !showColon; 

    document.getElementById("clock-display").innerHTML = hours + ":" + minutes + separator + seconds;
}

setInterval(updateClock, 1000);
updateClock();

let countdownInterval;

document.getElementById("countdown-btn").onclick = function() {
    let inputValue = document.getElementById("countdown-input").value;
    
    if (inputValue === "") {
        alert("Будь ласка, виберіть дату і час!");
        return;
    }

    let targetTime = new Date(inputValue).getTime();

    clearInterval(countdownInterval);

    countdownInterval = setInterval(function() {
        let now = new Date().getTime();
        let diff = targetTime - now;

        if (diff <= 0) {
            document.getElementById("countdown-result").innerHTML = "Час вийшов!";
            clearInterval(countdownInterval);
            return;
        }

        let days = Math.floor(diff / (1000 * 60 * 60 * 24));
        let hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById("countdown-result").innerHTML = 
            "Залишилось: " + days + "дн. " + hours + "год. " + minutes + "хв. " + seconds + "сек.";
    }, 1000);
};

let today = new Date();
let currentYear = today.getFullYear();
let currentMonth = today.getMonth() + 1;
if (currentMonth < 10) currentMonth = "0" + currentMonth;
document.getElementById("calendar-input").value = currentYear + "-" + currentMonth;

function buildCalendar() {
    let inputValue = document.getElementById("calendar-input").value;
    if (!inputValue) return;

    let parts = inputValue.split("-");
    let year = parseInt(parts[0]);
    let month = parseInt(parts[1]) - 1;

    let monthNames = ["Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень", 
                      "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"];
    document.getElementById("calendar-title").innerHTML = monthNames[month] + " " + year;

    let tbody = document.getElementById("calendar-body");
    tbody.innerHTML = "";

    let firstDayOfMonth = new Date(year, month, 1);
    let startDay = firstDayOfMonth.getDay();
    if (startDay === 0) startDay = 7;
    startDay = startDay - 1;

    let daysInMonth = new Date(year, month + 1, 0).getDate();

    let row = document.createElement("tr");

    for (let i = 0; i < startDay; i++) {
        let cell = document.createElement("td");
        row.appendChild(cell);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        if (row.children.length === 7) {
            tbody.appendChild(row);
            row = document.createElement("tr");
        }

        let cell = document.createElement("td");
        cell.innerHTML = day;
        row.appendChild(cell);
    }

    tbody.appendChild(row);
}

document.getElementById("calendar-btn").onclick = buildCalendar;
buildCalendar();

document.getElementById("birthday-btn").onclick = function() {
    let bdayInput = document.getElementById("birthday-input").value;
    if (!bdayInput) {
        alert("Виберіть дату народження!");
        return;
    }

    let bdayDate = new Date(bdayInput);
    let now = new Date();

    let nextBday = new Date(now.getFullYear(), bdayDate.getMonth(), bdayDate.getDate(), 0, 0, 0);

    if (nextBday < now) {
        nextBday.setFullYear(now.getFullYear() + 1);
    }

    let diff = nextBday.getTime() - now.getTime();

    let totalSeconds = Math.floor(diff / 1000);
    let totalMinutes = Math.floor(totalSeconds / 60);
    let totalHours = Math.floor(totalMinutes / 60);
    let totalDays = Math.floor(totalHours / 24);

    let months = nextBday.getMonth() - now.getMonth();
    if (months < 0) {
        months += 12;
    }
    
    let days = nextBday.getDate() - now.getDate();
    if (days < 0) {
        months--;
        if (months < 0) months = 11;
        
        let prevMonth = new Date(nextBday.getFullYear(), nextBday.getMonth(), 0);
        days = prevMonth.getDate() + days;
    }

    let hours = totalHours % 24;
    let minutes = totalMinutes % 60;
    let seconds = totalSeconds % 60;

    document.getElementById("birthday-result").innerHTML = 
        "До дня народження залишилось: <br>" + 
        months + " міс., " + days + " дн., " + hours + " год., " + minutes + " хв., " + seconds + " сек.";
};