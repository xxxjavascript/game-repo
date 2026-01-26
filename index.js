let secretNumber = 0;
let attemptCount = 0;
let currentGuesses = [];
let gameHistory = [];

const guessBtn = document.getElementById('guessBtn');
const guessInput = document.getElementById('guessInput');
const message = document.getElementById('message');
const attempts = document.getElementById('attempts');
const newBtn = document.getElementById('newBtn');
const historyList = document.getElementById('historyList');

startGame();
showHistory();

guessBtn.addEventListener("click", function () {
    checkGuess();
});

guessInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        checkGuess();
    }
});

newBtn.addEventListener("click", function () {
    startGame();
});

function startGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attemptCount = 0;
    currentGuesses = [];

    guessInput.value = "";
    guessInput.disabled = false;
    message.innerHTML = "";
    attempts.innerHTML = "";
    newBtn.style.display = "none";

    console.log("Secret number:", secretNumber);
}

function checkGuess() {
    let value = guessInput.value.trim();

    if (value === "") {
        message.innerHTML = "napiš číslo";
        return;
    }

    let number = parseInt(value);

    if (isNaN(number) || number < 1 || number > 100) {
        message.innerHTML = "jen číslo od 1 do 100";
        return;
    }

    attemptCount++;
    currentGuesses.push(number);

    if (number < secretNumber) {
        message.innerHTML = "moc malé";
    } else if (number > secretNumber) {
        message.innerHTML = "moc velké";
    } else {
        message.innerHTML = "vyhrál jsi!";
        guessInput.disabled = true;
        newBtn.style.display = "block";
        saveGame();
    }

    attempts.innerHTML = "pokusy: " + attemptCount;
    guessInput.value = "";
}

function saveGame() {
    let text = localStorage.getItem("history");
    let history;

    if (text == null) {
        history = [];
    } else {
        history = JSON.parse(text);
    }

    history.push(secretNumber + "|" + attemptCount + "|" + currentGuesses.join(","));

    localStorage.setItem("history", JSON.stringify(history));
    showHistory();
}

function showHistory() {
    let text = localStorage.getItem("history");

    if (text == null) {
        return;
    }

    let history = JSON.parse(text);
    historyList.innerHTML = "";

    for (let i = history.length - 1; i >= 0; i--) {
        let li = document.createElement("li");
        let parts = history[i].split("|");

        li.innerHTML =
            "Číslo: " + parts[0] +
            " | Pokusy: " + parts[1] +
            " | Tipy: " + parts[2];

        historyList.appendChild(li);
    }
}