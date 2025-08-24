// DOM Elements
const wordDisplay = document.getElementById('word-display'),
      optionsContainer = document.getElementById('options-container'),
      feedback = document.getElementById('feedback'),
      scoreDisplay = document.getElementById('score'),
      levelDisplay = document.getElementById('level'),
      wordCounterDisplay = document.getElementById('word-counter'),
      nextWordBtn = document.getElementById('next-word-btn'),
      levelCompleteScreen = document.getElementById('level-complete'),
      winScreen = document.getElementById('win-screen'),
      nextLevelBtn = document.getElementById('next-level-btn'),
      playAgainBtn = document.getElementById('play-again-btn');

// --- MASSIVE WORD BANK ---
const wordBank = {
    3: ["ACE", "ART", "BED", "BOX", "BOY", "BUS", "CAN", "CAT", "COW", "CUP", "DAY", "DOG", "EAR", "EAT", "EGG", "FLY", "FUN", "GET", "HAT", "HOT", "ICE", "JAM", "KEY", "LEG", "MAP"],
    4: ["AREA", "ARMY", "BABY", "BALL", "BANK", "BIRD", "BLUE", "BOAT", "BODY", "BOOK", "CAKE", "CARD", "CITY", "COIN", "DESK", "DOOR", "EAST", "FACE", "FISH", "FOOD", "FOUR", "GAME", "GIRL", "GOLD", "HAIR"],
    5: ["ABOUT", "ACTOR", "APPLE", "BEACH", "BLACK", "BRAIN", "BREAD", "BROWN", "CHAIR", "CHILD", "CLEAN", "CLOCK", "DANCE", "EARLY", "EARTH", "EIGHT", "EMAIL", "EMPTY", "ENJOY", "ENTRY", "EQUAL", "EVENT", "EXACT", "FIELD", "FIFTH"],
    6: ["ACTION", "ACTIVE", "ALWAYS", "ANIMAL", "ANSWER", "BATTLE", "BEAUTY", "BECOME", "BEFORE", "BOTTLE", "BRIDGE", "BRIGHT", "BROKEN", "BUILD", "BUTTER", "CAMERA", "CANDLE", "CENTER", "CHANCE", "CHANGE", "CIRCLE", "CLOUDY", "COLLEGE", "COLOUR", "CORNER"],
    7: ["ACCOUNT", "ADDRESS", "AGAINST", "AIRPORT", "ALREADY", "ANYBODY", "ANYTHING", "BALANCE", "BECAUSE", "BELIEVE", "BETWEEN", "BICYCLE", "BIRTHDAY", "BLANKET", "BORROW", "BUILDER", "BUSINESS", "CAPITAL", "CAREFUL", "CARTOON", "CENTURY", "CHICKEN", "CHOOSE", "CIRCLE", "COLLECT"],
    8: ["ACCIDENT", "ACTIVITY", "ACTUALLY", "ALTHOUGH", "AMERICAN", "ANYWHERE", "ARGUMENT", "ARTIST", "ATTENTION", "BEAUTIFUL", "BREAKFAST", "BUILDING", "BUSINESS", "CALENDAR", "CATEGORY", "COMPUTER", "CONTINUE", "CREATURE", "DANGEROUS", "DECEMBER", "DIAMOND", "DIFFERENT", "DIFFICULT", "DISCOVER", "DISTANCE"],
    9: ["ABSOLUTE", "ACCORDING", "ADDITION", "ADVANTAGE", "ADVENTURE", "AFTERNOON", "AGREEMENT", "AMAZING", "ANNOUNCEMENT", "APARTMENT", "ARGUMENT", "ATTENTION", "AVAILABLE", "BEAUTIFUL", "BREAKFAST", "BRILLIANT", "CELEBRATE", "CHARACTER", "COLLECTION", "COMMUNITY", "COMPETITION", "COMPLETE", "CONFIDENT", "CONNECTION", "CONVERSATION"],
    10: ["ACCEPTABLE", "ACCIDENTALLY", "ACCOMMODATE", "ACCOMPLISH", "ACCURATELY", "ACHIEVEMENT", "ADVERTISEMENT", "APPRECIATE", "APPROPRIATE", "APPROXIMATE", "ATTRACTIVE", "AUTHENTIC", "BACKGROUND", "BEHAVIOUR", "BENEFICIAL", "CELEBRATION", "CHALLENGE", "CHAMPIONSHIP", "CHARACTERISTIC", "CIVILIZATION", "COMMERCIAL", "COMMUNICATION", "COMPREHEND", "CONCENTRATION", "CONCLUSION"],
    11: ["ACCOMMODATION", "ACKNOWLEDGEMENT", "ADVERTISEMENT", "AGRICULTURE", "ANNOUNCEMENT", "ANTICIPATION", "APPRECIATION", "APPROXIMATELY", "ATMOSPHERE", "ATTRACTIVENESS", "CELEBRATION", "CIRCUMSTANCE", "CIVILIZATION", "CLASSIFICATION", "COLLABORATION", "COMMUNICATION", "COMPREHENSION", "CONCENTRATION", "CONGRATULATE", "CONSCIOUSNESS", "CONSTRUCTION", "CONTRIBUTION", "CONVERSATION", "COOPERATION", "CORRESPONDENCE"],
    12: ["ACCESSIBILITY", "ACCOMMODATION", "ADMINISTRATION", "ADVERTISEMENT", "AGRICULTURAL", "ANTHROPOLOGY", "APPRECIATION", "APPROPRIATELY", "ARCHAEOLOGY", "AUTHENTICITY", "BIOTECHNOLOGY", "CHARACTERISTIC", "CLASSIFICATION", "COLLABORATION", "COMMUNICATION", "COMPREHENSION", "CONCENTRATION", "CONGRATULATIONS", "CONSCIOUSNESS", "CONSTRUCTION", "CONTRIBUTION", "CONVERSATION", "COOPERATION", "CORRESPONDENCE", "DEMONSTRATION"]
};

// Game State
let score = 0, currentLevel = 1, wordIndexInLevel = 0, currentWord = '', missingLetter = '', levelWords = [];

function startGame() {
    score = 0; currentLevel = 1;
    scoreDisplay.textContent = score;
    winScreen.classList.add('hidden');
    levelCompleteScreen.classList.add('hidden');
    setupLevel(currentLevel);
}

function setupLevel(level) {
    const wordLength = level + 2;
    levelWords = [...wordBank[wordLength]].sort(() => 0.5 - Math.random()).slice(0, 25);
    wordIndexInLevel = 0;
    levelDisplay.textContent = level;
    generateNewChallenge();
}

function generateNewChallenge() {
    if (wordIndexInLevel >= 25) return; // Should not happen, but a safeguard
    
    currentWord = levelWords[wordIndexInLevel];
    wordCounterDisplay.textContent = `Word: ${wordIndexInLevel + 1} / 25`;
    
    const missingIndex = Math.floor(Math.random() * currentWord.length);
    missingLetter = currentWord[missingIndex];

    wordDisplay.textContent = currentWord.substring(0, missingIndex) + "_" + currentWord.substring(missingIndex + 1);
    
    generateOptions();
    nextWordBtn.classList.add('hidden');
    feedback.textContent = '';
}

function generateOptions() {
    optionsContainer.innerHTML = '';
    const options = new Set([missingLetter]);
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    while (options.size < 5) options.add(alphabet[Math.floor(Math.random() * alphabet.length)]);
    
    Array.from(options).sort(() => Math.random() - 0.5).forEach(letter => {
        const btn = document.createElement('button');
        btn.textContent = letter;
        btn.classList.add('option-btn');
        btn.onclick = () => checkAnswer(letter, btn);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(chosenLetter, btn) {
    document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
    
    if (chosenLetter === missingLetter) {
        score++;
        feedback.textContent = "Correct!";
        feedback.style.color = "#28a745";
        btn.classList.add('correct');
    } else {
        feedback.textContent = `Correct was: ${missingLetter}`;
        feedback.style.color = "#FF6347";
        btn.classList.add('incorrect');
    }
    
    scoreDisplay.textContent = score;
    wordDisplay.textContent = currentWord;
    nextWordBtn.classList.remove('hidden');
}

function handleNextWord() {
    wordIndexInLevel++;
    if (wordIndexInLevel < 25) {
        generateNewChallenge();
    } else {
        // Level Complete
        if (currentLevel < 10) {
            levelCompleteScreen.classList.remove('hidden');
        } else {
            winScreen.classList.remove('hidden');
        }
    }
}

nextWordBtn.addEventListener('click', handleNextWord);
nextLevelBtn.addEventListener('click', () => {
    currentLevel++;
    levelCompleteScreen.classList.add('hidden');
    setupLevel(currentLevel);
});
playAgainBtn.addEventListener('click', startGame);

startGame();