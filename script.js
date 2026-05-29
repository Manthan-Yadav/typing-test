// Typing Test Application

const textDisplay = document.getElementById('textDisplay');
const userInput = document.getElementById('userInput');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const timeDisplay = document.getElementById('time');
const resultsDiv = document.getElementById('results');

// Random paragraphs for testing
const testParagraphs = [
    "The quick brown fox jumps over the lazy dog. This is a sample text for the typing test. You can type to begin the test. Try to match the text as accurately as possible.",
    "Artificial intelligence is transforming the world in remarkable ways. From healthcare to education, technology continues to revolutionize how we live and work. The future holds endless possibilities for innovation and progress.",
    "Writing is a skill that improves with practice and dedication. Whether you're crafting stories, articles, or letters, clear communication is essential. Each word matters when conveying your thoughts and ideas.",
    "The mountains stood majestically against the sunset sky, their peaks catching the last golden rays of daylight. Birds sang their evening songs as the day slowly transitioned into night. Nature's beauty never ceased to amaze.",
    "Programming requires logical thinking and problem-solving abilities. Developers must write clean, efficient code while maintaining good documentation. Collaboration and continuous learning are keys to success in technology.",
    "Music has the power to touch hearts and inspire souls. Whether classical symphonies or modern melodies, each genre tells a unique story. The rhythm and harmony create emotions that words alone cannot express.",
    "Travel opens doors to new cultures and perspectives. Exploring different countries allows us to understand the world better. Every journey creates memories and experiences that last a lifetime.",
    "Cooking is both an art and a science that brings joy to people. Using fresh ingredients and creative techniques results in delicious meals. The kitchen is where tradition and innovation come together.",
    "Reading expands the mind and opens portals to infinite worlds. Books transport us to different times and places through imagination. A good story can change perspectives and touch the human spirit.",
    "The ocean waves crashed against the shore with rhythmic intensity. Seagulls flew overhead calling to each other in their language. The salty air filled the lungs of those who stood watching nature's power."
];

let testStarted = false;
let testFinished = false;
let startTime = null;
let timerInterval = null;
const testDuration = 60; // seconds
let timeRemaining = testDuration;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    userInput.disabled = true;
    updateDisplay();
});

// Start test button
startBtn.addEventListener('click', function() {
    if (!testStarted) {
        startTest();
    }
});

// Reset button
resetBtn.addEventListener('click', function() {
    resetTest();
});

// User input
userInput.addEventListener('input', function() {
    if (testStarted && !testFinished) {
        calculateMetrics();
    }
});

function startTest() {
    // Select random paragraph
    const randomIndex = Math.floor(Math.random() * testParagraphs.length);
    textDisplay.textContent = testParagraphs[randomIndex];
    
    testStarted = true;
    testFinished = false;
    timeRemaining = testDuration;
    startTime = Date.now();
    
    userInput.disabled = false;
    userInput.focus();
    userInput.value = '';
    startBtn.disabled = true;
    resultsDiv.style.display = 'none';
    textDisplay.classList.add('active');
    
    // Start timer
    timerInterval = setInterval(updateTimer, 100);
}

function resetTest() {
    testStarted = false;
    testFinished = false;
    timeRemaining = testDuration;
    startTime = null;
    
    // Clear timer
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // Reset UI
    userInput.disabled = true;
    userInput.value = '';
    startBtn.disabled = false;
    resultsDiv.style.display = 'none';
    textDisplay.classList.remove('active', 'correct', 'incorrect');
    
    // Reset display
    wpmDisplay.textContent = '0';
    accuracyDisplay.textContent = '100%';
    timeDisplay.textContent = '60s';
}

function updateTimer() {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    timeRemaining = testDuration - elapsed;
    
    timeDisplay.textContent = timeRemaining + 's';
    
    if (timeRemaining <= 0) {
        finishTest();
    }
}

function calculateMetrics() {
    const originalText = textDisplay.textContent;
    const typedText = userInput.value;
    
    // Calculate correct characters
    let correctChars = 0;
    for (let i = 0; i < typedText.length; i++) {
        if (i < originalText.length && typedText[i] === originalText[i]) {
            correctChars++;
        }
    }
    
    // Calculate accuracy
    const totalChars = Math.max(typedText.length, originalText.length);
    const accuracy = totalChars === 0 ? 100 : Math.round((correctChars / totalChars) * 100);
    
    // Calculate WPM (words per minute)
    const elapsedMinutes = (Date.now() - startTime) / 1000 / 60;
    const words = correctChars / 5; // Average word length is 5 characters
    const wpm = elapsedMinutes === 0 ? 0 : Math.round(words / elapsedMinutes);
    
    // Update display
    wpmDisplay.textContent = Math.max(0, wpm);
    accuracyDisplay.textContent = accuracy + '%';
    
    // Update text display color based on accuracy
    if (accuracy >= 95) {
        textDisplay.classList.remove('incorrect');
        textDisplay.classList.add('correct');
    } else if (accuracy < 80) {
        textDisplay.classList.remove('correct');
        textDisplay.classList.add('incorrect');
    } else {
        textDisplay.classList.remove('correct', 'incorrect');
    }
}

function finishTest() {
    testFinished = true;
    testStarted = false;
    
    clearInterval(timerInterval);
    
    userInput.disabled = true;
    startBtn.disabled = false;
    textDisplay.classList.remove('active');
    
    // Get final metrics
    const originalText = textDisplay.textContent;
    const typedText = userInput.value;
    
    let correctChars = 0;
    for (let i = 0; i < typedText.length; i++) {
        if (i < originalText.length && typedText[i] === originalText[i]) {
            correctChars++;
        }
    }
    
    const totalChars = Math.max(typedText.length, originalText.length);
    const accuracy = totalChars === 0 ? 100 : Math.round((correctChars / totalChars) * 100);
    
    const words = correctChars / 5;
    const wpm = Math.round(words / (testDuration / 60));
    
    // Display results
    document.getElementById('finalWpm').textContent = Math.max(0, wpm);
    document.getElementById('finalAccuracy').textContent = accuracy + '%';
    document.getElementById('finalTime').textContent = testDuration + 's';
    document.getElementById('correctChars').textContent = correctChars;
    document.getElementById('totalChars').textContent = typedText.length;
    
    resultsDiv.style.display = 'block';
}

function updateDisplay() {
    // Initial display update
    wpmDisplay.textContent = '0';
    accuracyDisplay.textContent = '100%';
    timeDisplay.textContent = '60s';
}
