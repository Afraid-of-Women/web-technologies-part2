const rLight = document.getElementById('r-light');
const yLight = document.getElementById('y-light');
const gLight = document.getElementById('g-light');
const trafficText = document.getElementById('traffic-text');
const btnNext = document.getElementById('btn-next');
const btnTime = document.getElementById('btn-time');

let tRed = 5;
let tYellow = 3;
let tGreen = 7;

let currentLight = 'red'; 
let trafficTimeout;
let blinkInterval;

function clearAll() {
    rLight.classList.remove('active-red');
    yLight.classList.remove('active-yellow');
    gLight.classList.remove('active-green');
    clearTimeout(trafficTimeout);
    clearInterval(blinkInterval);
}

function startBlinking() {
    clearAll();
    trafficText.textContent = 'Стан: Миготливий жовтий';
    
    let count = 0;
    blinkInterval = setInterval(() => {
        yLight.classList.toggle('active-yellow');
        count++;
        
        if (count >= 6) {
            currentLight = 'red';
            runTraffic();
        }
    }, 500);
}

function runTraffic() {
    clearAll();

    if (currentLight === 'red') {
        rLight.classList.add('active-red');
        trafficText.textContent = 'Стан: Червоний';
        trafficTimeout = setTimeout(() => {
            currentLight = 'yellow';
            runTraffic();
        }, tRed * 1000);
    } 
    else if (currentLight === 'yellow') {
        yLight.classList.add('active-yellow');
        trafficText.textContent = 'Стан: Жовтий';
        trafficTimeout = setTimeout(() => {
            currentLight = 'green';
            runTraffic();
        }, tYellow * 1000);
    } 
    else if (currentLight === 'green') {
        gLight.classList.add('active-green');
        trafficText.textContent = 'Стан: Зелений';
        trafficTimeout = setTimeout(() => {
            currentLight = 'blink';
            runTraffic();
        }, tGreen * 1000);
    } 
    else if (currentLight === 'blink') {
        startBlinking();
    }
}

btnNext.addEventListener('click', () => {
    if (currentLight === 'red') currentLight = 'yellow';
    else if (currentLight === 'yellow') currentLight = 'green';
    else if (currentLight === 'green') currentLight = 'blink';
    else if (currentLight === 'blink') currentLight = 'red';
    
    runTraffic();
});

btnTime.addEventListener('click', () => {
    let r = prompt('Червоний колір (секунди):', tRed);
    let y = prompt('Жовтий колір (секунди):', tYellow);
    let g = prompt('Зелений колір (секунди):', tGreen);

    if (r) tRed = Number(r);
    if (y) tYellow = Number(y);
    if (g) tGreen = Number(g);

    runTraffic();
});

runTraffic();