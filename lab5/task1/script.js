const lampBlock = document.getElementById('lamp-block');
const lampText = document.getElementById('lamp-text');
const btnToggle = document.getElementById('btn-toggle');
const selectType = document.getElementById('select-type');
const btnBright = document.getElementById('btn-bright');

let lampOn = false;
let brightValue = 100;
let idleTimer;

function resetTimer() {
    clearTimeout(idleTimer);

    idleTimer = setTimeout(() => {
        if (lampOn === true) {
            lampOn = false;
            lampBlock.className = 'lamp off';
            lampBlock.style.opacity = 1;
            lampBlock.textContent = 'Викл';
            btnToggle.textContent = 'Включити';
            lampText.textContent = 'Стан: Вимкнено (авто)';
        }
    }, 5 * 60 * 1000);
}

btnToggle.addEventListener('click', () => {
    if (lampOn === false) {
        lampOn = true;
        let type = selectType.value;
        
        lampBlock.className = 'lamp on-' + type;
        lampBlock.style.opacity = brightValue / 100;
        lampBlock.textContent = 'Вкл';
        btnToggle.textContent = 'Виключити';
        lampText.textContent = 'Стан: Ввімкнено';
    } else {
        lampOn = false;
        lampBlock.className = 'lamp off';
        lampBlock.style.opacity = 1;
        lampBlock.textContent = 'Викл';
        btnToggle.textContent = 'Включити';
        lampText.textContent = 'Стан: Вимкнено';
    }
    resetTimer();
});

selectType.addEventListener('change', () => {
    if (lampOn === true) {
        let type = selectType.value;
        lampBlock.className = 'lamp on-' + type;
    }
    resetTimer();
});

btnBright.addEventListener('click', () => {
    if (selectType.value === 'eco') {
        alert('Для енергозберігаючої лампочки не можна змінювати яскравість!');
        return;
    }

    let res = prompt('Введіть яскравість від 10 до 100:', brightValue);
    
    if (res !== null) {
        brightValue = Number(res);

        if (lampOn === true) {
            lampBlock.style.opacity = brightValue / 100;
        }
    }
    resetTimer();
});

document.addEventListener('click', resetTimer);

resetTimer();