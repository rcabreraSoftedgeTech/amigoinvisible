// Palabras del juego
const words = [
    { word: "MALE", clue: "The opposite of female." },
    { word: "MATE", clue: "Bebida que me encanta tomar; siempre con bombilla." },
    { word: "MOTE", clue: "Sinónimo de apodo muy usado en España." },
    { word: "MOTO", clue: "A veces se me va… y bastante seguido." },
    { word: "FOTO", clue: "¿Sacaste la…? Esa que siempre pedimos en chistes subidos de tono." },
    { word: "TOTO", clue: "¿Quién soy?" }
];

let ladder = document.getElementById("ladder");
let clueBox = document.getElementById("clue-box");
let feedback = document.getElementById("feedback");

let inputs = []; 
let lastWordShown = false;

// Crear fila
function createRow(item, index, isLast = false) {
    const row = document.createElement("div");
    row.className = "word-row";
    if (isLast) row.id = "last-word";

    const rowInputs = [];

    item.word.split("").forEach((_, i) => {
        const box = document.createElement("div");
        box.className = "letter-box";

        const input = document.createElement("input");
        input.maxLength = 1;
        input.dataset.word = index;
        input.dataset.position = i;

        input.addEventListener("input", handleInput);
        input.addEventListener("keydown", handleKey);
        input.addEventListener("focus", updateClueOnFocus);

        box.appendChild(input);
        row.appendChild(box);
        rowInputs.push(input);
    });

    ladder.appendChild(row);
    inputs[index] = rowInputs;
}

// Crear filas excepto la última
for (let i = 0; i < words.length - 1; i++) {
    createRow(words[i], i);
}

// Manejo de escritura
function handleInput(e) {
    const input = e.target;
    const value = input.value.toUpperCase();
    const wordIndex = Number(input.dataset.word);
    const pos = Number(input.dataset.position);
    const expectedWord = words[wordIndex].word;

    input.value = value.slice(0, 1);

    if (input.value === "") return;

    if (input.value === expectedWord[pos]) {

        if (pos + 1 < expectedWord.length) {
            inputs[wordIndex][pos + 1].focus();
        } else {
            markCompleted(wordIndex);
            goToNextWord(wordIndex);
        }

    } else {
        input.value = "";
        setTimeout(() => input.focus(), 0);
    }

    checkCompletion();
}

// Manejo de backspace
function handleKey(e) {
    const input = e.target;
    const wordIndex = Number(input.dataset.word);
    const pos = Number(input.dataset.position);

    if (e.key === "Backspace" && input.value === "" && pos > 0) {
        inputs[wordIndex][pos - 1].focus();
    }
}

// Actualizar pista
function updateClueOnFocus(e) {
    const wordIndex = Number(e.target.dataset.word);
    clueBox.textContent = words[wordIndex].clue;
}

// Marcar palabra correcta
function markCompleted(wordIndex) {
    ladder.children[wordIndex].classList.add("correct");
}

// Pasar automáticamente a la siguiente
function goToNextWord(wordIndex) {
    const nextIndex = wordIndex + 1;

    if (nextIndex === words.length - 1 && !lastWordShown) {
        lastWordShown = true;
        createRow(words[words.length - 1], words.length - 1, true);

        setTimeout(() => {
            inputs[words.length - 1][0].focus();
        }, 50);

        return;
    }

    if (inputs[nextIndex]) {
        inputs[nextIndex][0].focus();
    }
}

// Verificación final
function checkCompletion() {
    let allGood = true;

    for (let i = 0; i < ladder.children.length; i++) {
        if (i >= words.length) continue;

        const expected = words[i].word;

        for (let j = 0; j < expected.length; j++) {
            if (!inputs[i][j]) continue;
            if (inputs[i][j].value.toUpperCase() !== expected[j]) {
                allGood = false;
            }
        }
    }

    if (allGood && lastWordShown) {
        feedback.textContent = "¡Felicidades! Adivinaste.";
    } else {
        feedback.textContent = "";
    }
}
