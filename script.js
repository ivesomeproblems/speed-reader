let phrases = [];
let currentIndex = 0;
let timer = null;

const display = document.getElementById('display');
const inputText = document.getElementById('input-text');
const speedInput = document.getElementById('speed');
const speedValue = document.getElementById('speed-value');
const progressBar = document.getElementById('progress-bar');

// Обновление текста скорости
speedInput.oninput = function() {
    speedValue.innerText = this.value;
    if (timer) { // Если чтение идет, обновляем темп на лету
        pauseReading();
        startReading();
    }
};

// Функция разбивки на фразы
function createPhrases(text) {
    // Убираем лишние пробелы и делим по словам
    const words = text.trim().split(/\s+/);
    const result = [];
    let currentPhrase = [];

    words.forEach((word) => {
        currentPhrase.push(word);
        // Заканчиваем фразу, если 3 слова ИЛИ есть знак препинания
        const isEnd = /[.!?;:]/.test(word);
        if (currentPhrase.length >= 3 || isEnd) {
            result.push(currentPhrase.join(' '));
            currentPhrase = [];
        }
    });

    if (currentPhrase.length > 0) result.push(currentPhrase.join(' '));
    return result;
}

function updateProgress() {
    if (phrases.length === 0) return;
    const progress = (currentIndex / phrases.length) * 100;
    progressBar.style.width = `${progress}%`;
}

function startReading() {
    const text = inputText.value.trim();
    if (!text) return alert("Пожалуйста, вставьте текст.");

    // Если начали заново или сменили текст
    if (phrases.length === 0) {
        phrases = createPhrases(text);
        currentIndex = 0;
    }

    const wpm = parseInt(speedInput.value);
    // Среднее кол-во слов в фразе около 2.5. Вычисляем задержку:
    const interval = (60 / wpm) * 1000 * 2.5;

    // Очищаем старый таймер перед запуском нового
    if (timer) clearInterval(timer);

    timer = setInterval(() => {
        if (currentIndex < phrases.length) {
            display.innerText = phrases[currentIndex];
            currentIndex++;
            updateProgress();
        } else {
            resetReading();
            display.innerText = "Чтение завершено";
        }
    }, interval);
}

function pauseReading() {
    clearInterval(timer);
    timer = null;
}

function resetReading() {
    pauseReading();
    phrases = [];
    currentIndex = 0;
    updateProgress();
    display.innerText = "Готов к чтению";
}