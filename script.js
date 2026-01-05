// Answer key for all questions
const answers = {
    // Topic 1: Real Numbers
    '1-1': { correct: 'c', explanation: '√17 is irrational because 17 is not a perfect square. √100 = 10 (rational), 0.6̄ is a repeating decimal (rational), and -15/4 is a fraction (rational).' },
    '1-2': { correct: 'b', explanation: '√64 = 8 and √81 = 9, so √68 is between 8 and 9.' },
    '1-3': { correct: 'b', explanation: 'Rational × Irrational = Irrational (unless the rational is 0). Since √3 is irrational, 5 × √3 is also irrational.' },
    '1-4': { correct: 'c', explanation: '√30 ≈ 5.48, 5.4̄ = 5.444... ≈ 5.44, 5.5 = 5.5. So the order is: 5.4̄, 5.5, √30' },
    '1-5': { correct: 'c', explanation: '√144/4 = 12/4 = 3, which is a whole number.' },

    // Topic 2: Laws of Exponents
    '2-1': { correct: 'b', explanation: 'When multiplying with the same base, ADD exponents: n⁴ · n⁶ = n⁴⁺⁶ = n¹⁰' },
    '2-2': { correct: 'c', explanation: '(3x²)³ = 3³ · x²·³ = 27x⁶' },
    '2-3': { correct: 'c', explanation: 'When dividing with the same base, SUBTRACT exponents: b¹² ÷ b⁵ = b¹²⁻⁵ = b⁷' },
    '2-4': { correct: 'c', explanation: 'Only the variable has the negative exponent: 7y⁻³ = 7 · (1/y³) = 7/y³' },
    '2-5': { correct: 'a', explanation: '(4a³b)² = 16a⁶b². Then ÷ (2ab)² = ÷ 4a²b². Result: 16a⁶b² ÷ 4a²b² = 4a⁴' },

    // Topic 3: Scientific Notation & Radicals
    '3-1': { correct: 'b', explanation: '0.000000318 = 3.18 × 10⁻⁷ (move decimal 7 places right, so exponent is -7)' },
    '3-2': { correct: 'a', explanation: '(6 × 10⁴) × (5 × 10³) = 30 × 10⁷ = 3 × 10⁸' },
    '3-3': { correct: 'a', explanation: '√98 = √(49 × 2) = √49 × √2 = 7√2' },
    '3-4': { correct: 'a', explanation: '20 - 3√25 + 7 = 20 - 3(5) + 7 = 20 - 15 + 7 = 12' },
    '3-5': { correct: 'b', explanation: '(8 × 10⁻⁵) ÷ (8 × 10⁻⁶) = 1 × 10¹ = 10 times wider' },

    // Topic 4: Equivalent Expressions
    '4-1': { correct: 'a', explanation: 'GCF of 15 and 25 is 5. 15x + 25 = 5(3x + 5)' },
    '4-2': { correct: 'a', explanation: 'GCF is 5ab. 10a²b - 15ab² = 5ab(2a - 3b)' },
    '4-3': { correct: 'a', explanation: '(x + 5)(x - 2) = x² - 2x + 5x - 10 = x² + 3x - 10' },
    '4-4': { correct: 'a', explanation: '4(3x - 2) + 2(x + 5) = 12x - 8 + 2x + 10 = 14x + 2' },
    '4-5': { correct: 'a', explanation: '(3x - 4)(x + 2) = 3x² + 6x - 4x - 8 = 3x² + 2x - 8' },

    // Topic 5: Equations & Inequalities
    '5-1': { correct: 'a', explanation: '4(x + 3) - 2 = 3x + 16 → 4x + 12 - 2 = 3x + 16 → 4x + 10 = 3x + 16 → x = 6' },
    '5-2': { correct: 'a', explanation: '3(x - 2) = 3x - 5 → 3x - 6 = 3x - 5 → -6 = -5. False statement means no solution.' },
    '5-3': { correct: 'b', explanation: '-3x + 7 ≤ 19 → -3x ≤ 12 → x ≥ -4 (flip the sign when dividing by negative!)' },
    '5-4': { correct: 'c', explanation: 'x² = 121 means x = ±√121 = ±11. Remember both positive and negative solutions!' },
    '5-5': { correct: 'b', explanation: 'x³ = 64 means x = ∛64 = 4. Cube roots have only one real solution.' }
};

// Track current topic
let currentTopic = 1;
const totalTopics = 6;

// Track scores by topic
let topicScores = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0
};

// Track if quiz has been submitted
let quizSubmitted = false;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to topic dots
    document.querySelectorAll('.topic-dot').forEach(dot => {
        dot.addEventListener('click', function() {
            const topic = parseInt(this.dataset.topic);
            if (topic) {
                goToTopic(topic);
            }
        });
    });

    // Add change handlers to all radio buttons
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', function() {
            const questionId = this.name.replace('q', '');
            const questionBlock = document.querySelector(`[data-question="${questionId}"]`);

            // Check if already answered
            if (questionBlock.dataset.answered === 'true') {
                return;
            }

            // Process the answer
            processAnswer(questionId, this.value);
        });
    });

    // Add click handlers to option labels for better UX
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function(e) {
            const radio = this.querySelector('input[type="radio"]');
            if (!radio) return;

            const questionId = radio.name.replace('q', '');
            const questionBlock = document.querySelector(`[data-question="${questionId}"]`);

            // Check if already answered
            if (questionBlock.dataset.answered === 'true') {
                e.preventDefault();
                return;
            }

            // Select the radio and process
            radio.checked = true;
            processAnswer(questionId, radio.value);
        });
    });

    updateProgress();
});

// Process an answer selection
function processAnswer(questionId, selectedValue) {
    const questionBlock = document.querySelector(`[data-question="${questionId}"]`);

    // Mark as answered immediately
    questionBlock.dataset.answered = 'true';

    // Lock all options for this question
    const options = questionBlock.querySelectorAll('.option');
    const radioButtons = questionBlock.querySelectorAll('input[type="radio"]');

    radioButtons.forEach(radio => {
        radio.disabled = true;
    });

    options.forEach(opt => {
        opt.style.pointerEvents = 'none';
        opt.style.cursor = 'not-allowed';
    });

    // Check the answer and show feedback
    checkAnswer(questionId, selectedValue);
    updateProgress();
}

// Navigate to a specific topic
function goToTopic(topicNum) {
    // Hide all topics
    document.querySelectorAll('.content-card').forEach(card => {
        card.classList.remove('active');
    });

    // Show selected topic
    document.getElementById('topic' + topicNum).classList.add('active');

    // Update navigation dots
    document.querySelectorAll('.topic-dot').forEach(dot => {
        dot.classList.remove('active');
        if (parseInt(dot.dataset.topic) === topicNum) {
            dot.classList.add('active');
        }
    });

    currentTopic = topicNum;
}

// Navigate to next topic
function nextTopic() {
    if (currentTopic < totalTopics) {
        goToTopic(currentTopic + 1);
    }
}

// Navigate to previous topic
function prevTopic() {
    if (currentTopic > 1) {
        goToTopic(currentTopic - 1);
    }
}

// Check individual answer and provide feedback
function checkAnswer(questionId, selectedValue) {
    const answer = answers[questionId];
    const feedbackEl = document.getElementById('feedback-' + questionId);
    const questionBlock = document.querySelector(`[data-question="${questionId}"]`);
    const options = questionBlock.querySelectorAll('.option');

    // Reset option styling
    options.forEach(opt => {
        opt.classList.remove('selected', 'correct-answer', 'wrong-answer');
    });

    // Mark selected option
    const selectedOption = questionBlock.querySelector(`input[value="${selectedValue}"]`).parentElement;
    selectedOption.classList.add('selected');

    if (selectedValue === answer.correct) {
        feedbackEl.textContent = '✓ Correct! ' + answer.explanation;
        feedbackEl.className = 'feedback show correct';
        questionBlock.classList.remove('incorrect');
        questionBlock.classList.add('correct');
        selectedOption.classList.add('correct-answer');
    } else {
        feedbackEl.textContent = '✗ Not quite. ' + answer.explanation;
        feedbackEl.className = 'feedback show incorrect';
        questionBlock.classList.remove('correct');
        questionBlock.classList.add('incorrect');
        selectedOption.classList.add('wrong-answer');

        // Also show the correct answer
        const correctOption = questionBlock.querySelector(`input[value="${answer.correct}"]`).parentElement;
        correctOption.classList.add('correct-answer');
    }
}

// Submit the entire quiz
function submitQuiz() {
    quizSubmitted = true;

    // Calculate scores for each topic
    for (let topic = 1; topic <= 5; topic++) {
        topicScores[topic] = 0;
        for (let q = 1; q <= 5; q++) {
            const questionId = `${topic}-${q}`;
            const selectedInput = document.querySelector(`input[name="q${questionId}"]:checked`);

            if (selectedInput && selectedInput.value === answers[questionId].correct) {
                topicScores[topic]++;
            }
        }
    }

    // Calculate total score
    const totalScore = Object.values(topicScores).reduce((a, b) => a + b, 0);
    const percentage = Math.round((totalScore / 25) * 100);

    // Update results page
    document.getElementById('totalScore').textContent = totalScore;
    document.getElementById('scorePercent').textContent = percentage + '%';

    // Update topic bars
    for (let topic = 1; topic <= 5; topic++) {
        const score = topicScores[topic];
        const bar = document.getElementById('bar-topic' + topic);
        const text = document.getElementById('score-topic' + topic);

        bar.style.width = (score / 5 * 100) + '%';
        text.textContent = score + '/5';

        // Color the bar based on score
        if (score >= 4) {
            bar.style.background = 'linear-gradient(90deg, #4CAF50, #8BC34A)';
        } else if (score >= 3) {
            bar.style.background = 'linear-gradient(90deg, #ff9800, #ffc107)';
        } else {
            bar.style.background = 'linear-gradient(90deg, #f44336, #ff5722)';
        }
    }

    // Generate recommendations
    const recommendations = document.getElementById('recommendations');
    const weakTopics = [];
    const topicNames = {
        1: 'Real Numbers',
        2: 'Laws of Exponents',
        3: 'Scientific Notation & Radicals',
        4: 'Equivalent Expressions',
        5: 'Equations & Inequalities'
    };

    for (let topic = 1; topic <= 5; topic++) {
        if (topicScores[topic] < 4) {
            weakTopics.push(topicNames[topic]);
        }
    }

    if (weakTopics.length === 0) {
        recommendations.className = 'recommendations perfect';
        recommendations.innerHTML = `
            <h4>Excellent Work!</h4>
            <p>You've demonstrated mastery across all topics! You're well-prepared for what's ahead.</p>
        `;
    } else {
        recommendations.innerHTML = `
            <h4>Areas to Review</h4>
            <p>Consider reviewing these topics before moving on:</p>
            <ul>
                ${weakTopics.map(topic => `<li>${topic}</li>`).join('')}
            </ul>
        `;
    }

    // Mark topic dots as completed based on scores
    document.querySelectorAll('.topic-dot').forEach(dot => {
        const topic = parseInt(dot.dataset.topic);
        if (topic && topic <= 5 && topicScores[topic] >= 4) {
            dot.classList.add('completed');
        }
    });

    // Go to results page
    goToTopic(6);
    updateProgress();
}

// Retry the quiz
function retryQuiz() {
    quizSubmitted = false;

    // Reset all scores
    for (let topic = 1; topic <= 5; topic++) {
        topicScores[topic] = 0;
    }

    // Clear all selections and feedback, and re-enable radio buttons
    document.querySelectorAll('.question-block').forEach(block => {
        block.dataset.answered = 'false';
        block.classList.remove('correct', 'incorrect');
    });

    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.checked = false;
        radio.disabled = false;
    });

    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected', 'correct-answer', 'wrong-answer');
        opt.style.pointerEvents = 'auto';
        opt.style.cursor = 'pointer';
    });

    document.querySelectorAll('.feedback').forEach(feedback => {
        feedback.className = 'feedback';
        feedback.textContent = '';
    });

    document.querySelectorAll('.topic-dot').forEach(dot => {
        dot.classList.remove('completed');
    });

    // Go back to first topic
    goToTopic(1);
    updateProgress();
}

// Update progress bar
function updateProgress() {
    let answeredCount = 0;

    for (let topic = 1; topic <= 5; topic++) {
        for (let q = 1; q <= 5; q++) {
            const questionId = `${topic}-${q}`;
            const selectedInput = document.querySelector(`input[name="q${questionId}"]:checked`);
            if (selectedInput) {
                answeredCount++;
            }
        }
    }

    const percentage = Math.round((answeredCount / 25) * 100);
    document.getElementById('progressFill').style.width = percentage + '%';
    document.getElementById('progressText').textContent = percentage + '%';
}
