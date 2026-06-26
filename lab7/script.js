const getHitTime = (currentTime, startTime) => (currentTime - startTime) / 1000;
const formatTime = (time) => time.toFixed(2);
const getNextWalkFrame = (currentFrame) => (currentFrame + 1) % 3;
const calculateDelay = (randomVal, min, max) => randomVal * (max - min) + min;

const createInitState = () => ({ phase: 'INIT', playerTime: 0, startTime: 0 });
const stateWalking = (state) => ({ ...state, phase: 'WALKING', playerTime: 0 });
const stateStanding = (state) => ({ ...state, phase: 'STANDING' });
const stateFiring = (state, time) => ({ ...state, phase: 'FIRING', startTime: time });
const stateWin = (state, hitTime) => ({ ...state, phase: 'WIN', playerTime: hitTime });
const stateLose = (state, maxTime) => ({ ...state, phase: 'LOSE', playerTime: maxTime });
const stateFoul = (state) => ({ ...state, phase: 'FOUL' });

const getPhaseMessage = (phase) => {
    const messages = { FIRING: 'FIRE!', WIN: 'YOU WON!', LOSE: 'YOU LOST!', FOUL: 'FOUL!' };
    return messages[phase] || '';
};

const getPhaseImage = (phase, walkFrame) => {
    const images = {
        WALKING: `assets/walk${walkFrame + 1}.png`,
        STANDING: 'assets/fire1.png',
        FIRING: 'assets/fire1.png',
        WIN: 'assets/death.png',
        LOSE: 'assets/fire3.png',
        FOUL: 'assets/fire1.png'
    };
    return images[phase];
};

const getPhaseMusic = (phase) => {
    const music = {
        WALKING: 'assets/sound_walk.mp3',
        STANDING: 'assets/sound_stand.mp3',
        FIRING: 'assets/sound_fire_bg.mp3',
        WIN: 'assets/sound_win.mp3',
        LOSE: 'assets/sound_lose.mp3',
        FOUL: 'assets/sound_lose.mp3'
    };
    return music[phase];
};

const isGameEnded = (phase) => ['WIN', 'LOSE', 'FOUL', 'INIT'].includes(phase);

const TARGET_TIME_SEC = 0.60;
let currentState = createInitState();
let currentWalkFrame = 0;
let mainTimer = null;

const bgAudio = new Audio();
const sfxAudio = new Audio();

const elGunman = document.getElementById('gunman');
const elUiLayer = document.getElementById('ui-layer');
const elPlayerTimer = document.getElementById('player-timer');
const elTargetTimer = document.getElementById('target-timer');
const elRestartBtn = document.getElementById('restart-btn');

elTargetTimer.innerText = formatTime(TARGET_TIME_SEC);

const render = () => {
    elUiLayer.innerText = getPhaseMessage(currentState.phase);
    elGunman.style.backgroundImage = `url('${getPhaseImage(currentState.phase, currentWalkFrame)}')`;
    elPlayerTimer.innerText = formatTime(currentState.playerTime);
    
    const ended = isGameEnded(currentState.phase);
    elRestartBtn.disabled = !ended;
    elRestartBtn.innerText = ended ? (currentState.phase === 'INIT' ? 'Play' : 'Play again') : 'Duel';
};

const dispatch = (newState) => {
    const oldPhase = currentState.phase;
    currentState = newState;
    
    if (oldPhase !== currentState.phase) {
        const musicSrc = getPhaseMusic(currentState.phase);
        if (musicSrc) {
            bgAudio.src = musicSrc;
            bgAudio.loop = ['WALKING', 'STANDING', 'FIRING'].includes(currentState.phase);
            bgAudio.play().catch(() => {});
        }
    }
    render();
};

setInterval(() => {
    if (currentState.phase === 'WALKING') {
        currentWalkFrame = getNextWalkFrame(currentWalkFrame);
        render();
    }
}, 200);

const updateLiveTimer = () => {
    if (currentState.phase === 'FIRING') {
        elPlayerTimer.innerText = formatTime(getHitTime(performance.now(), currentState.startTime));
        requestAnimationFrame(updateLiveTimer);
    }
};

const handleStart = () => {
    clearTimeout(mainTimer);
    dispatch(stateWalking(currentState));
    
    elGunman.style.transition = 'none';
    elGunman.style.left = '-150px';

    setTimeout(() => {
        elGunman.style.transition = 'left 2s linear';
        elGunman.style.left = '325px';
    }, 50);

    mainTimer = setTimeout(() => {
        dispatch(stateStanding(currentState));
        
        const delay = calculateDelay(Math.random(), 1000, 3500);
        
        mainTimer = setTimeout(() => {
            dispatch(stateFiring(currentState, performance.now()));
            updateLiveTimer();
            
            mainTimer = setTimeout(() => {
                sfxAudio.src = 'assets/sound_shot.mp3'; 
                sfxAudio.play().catch(() => {});
                dispatch(stateLose(currentState, TARGET_TIME_SEC));
            }, TARGET_TIME_SEC * 1000);
            
        }, delay);
    }, 2000);
};

const handleShoot = (event) => {
    event.preventDefault();
    if (isGameEnded(currentState.phase)) return;
    
    clearTimeout(mainTimer);
    sfxAudio.src = 'assets/sound_shot.mp3'; 
    sfxAudio.play().catch(() => {});

    if (currentState.phase === 'FIRING') {
        const hitTime = getHitTime(performance.now(), currentState.startTime);
        dispatch(stateWin(currentState, hitTime));
    } else {
        dispatch(stateFoul(currentState));
    }
};

elRestartBtn.addEventListener('click', handleStart);
elGunman.addEventListener('mousedown', handleShoot);

render();