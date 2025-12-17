// Korean 4 Quiz Application - Main Script
// Quiz Engine and UI Controller

class KoreanQuiz {
    constructor() {
        this.currentChapterGroup = null;
        this.currentTest = null;
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = {
            correct: 0,
            incorrect: 0,
            byType: {}
        };
        this.answered = false;

        this.initializeApp();
    }

    initializeApp() {
        this.setupEventListeners();
        this.showScreen('chapterSelection');
    }

    setupEventListeners() {
        // Chapter selection
        document.querySelectorAll('.chapter-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.classList.contains('btn-primary') ||
                    e.target.closest('.btn-primary')) {
                    const chapters = card.getAttribute('data-chapters');
                    this.selectChapterGroup(chapters);
                }
            });
        });

        // Back to chapters
        document.getElementById('backToChapters').addEventListener('click', () => {
            this.showScreen('chapterSelection');
        });

        // Quiz navigation
        document.getElementById('nextBtn').addEventListener('click', () => {
            this.handleNextButton();
        });

        document.getElementById('prevBtn').addEventListener('click', () => {
            this.previousQuestion();
        });

        document.getElementById('exitQuiz').addEventListener('click', () => {
            if (confirm('Are you sure you want to exit? Your progress will be lost.')) {
                this.showScreen('testSelection');
                this.displayTestList();
            }
        });

        // Results actions
        document.getElementById('retryQuiz').addEventListener('click', () => {
            this.startTest(this.currentTest);
        });

        document.getElementById('backToTests').addEventListener('click', () => {
            this.showScreen('testSelection');
            this.displayTestList();
        });
    }

    selectChapterGroup(chapters) {
        this.currentChapterGroup = chapters;
        this.showScreen('testSelection');
        this.displayTestList();
    }

    displayTestList() {
        const testList = document.getElementById('testList');
        const tests = questionBank[this.currentChapterGroup];

        testList.innerHTML = tests.map((test, index) => `
            <div class="test-item" data-test-id="${test.id}">
                <div class="test-info">
                    <h3>${test.title}</h3>
                    <div class="test-meta">
                        <span>📝 ${test.questions.length} questions</span>
                        <span>⏱️ ~${Math.ceil(test.questions.length / 2)} minutes</span>
                    </div>
                </div>
                <span class="test-badge">Start</span>
            </div>
        `).join('');

        // Add click listeners to test items
        document.querySelectorAll('.test-item').forEach(item => {
            item.addEventListener('click', () => {
                const testId = item.getAttribute('data-test-id');
                const test = tests.find(t => t.id === testId);
                this.startTest(test);
            });
        });
    }

    startTest(test) {
        this.currentTest = test;
        this.currentQuestionIndex = 0;
        this.userAnswers = new Array(test.questions.length).fill(null);
        this.score = {
            correct: 0,
            incorrect: 0,
            byType: {}
        };
        this.answered = false;

        this.showScreen('quizScreen');
        this.displayQuestion();
    }

    displayQuestion() {
        const question = this.currentTest.questions[this.currentQuestionIndex];
        this.answered = this.userAnswers[this.currentQuestionIndex] !== null;

        // Update progress
        document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
        document.getElementById('totalQuestions').textContent = this.currentTest.questions.length;

        const progress = ((this.currentQuestionIndex + 1) / this.currentTest.questions.length) * 100;
        document.getElementById('progressFill').style.width = `${progress}%`;

        // Update question type badge
        const typeNames = {
            'reading-passage': 'Reading Comprehension',
            'correctness': 'X, O - Correctness Check',
            'synonym': 'Synonym Match',
            'antonym': 'Antonym Match',
            'fill': 'Fill in the Blank',
            'error': 'Error Correction',
            'error-interactive': 'Error Correction (Interactive)',
            'conversation': 'Conversation'
        };
        document.getElementById('questionTypeBadge').textContent = typeNames[question.type];

        // Display question content
        this.renderQuestionContent(question);

        // Update navigation buttons
        document.getElementById('prevBtn').disabled = this.currentQuestionIndex === 0;

        if (this.answered) {
            document.getElementById('nextBtn').textContent =
                this.currentQuestionIndex === this.currentTest.questions.length - 1 ? 'Show Results' : 'Next';
        } else {
            document.getElementById('nextBtn').textContent = 'Check Answer';
        }

        // Hide feedback initially
        document.getElementById('feedback').classList.remove('show');
    }

    renderQuestionContent(question) {
        const contentDiv = document.getElementById('questionContent');
        const optionsDiv = document.getElementById('optionsContainer');

        switch (question.type) {
            case 'reading-passage':
                // Display the reading passage - make it STICKY
                contentDiv.innerHTML = `
                    <div class="reading-passage" style="position: sticky; top: 0; background: white; z-index: 10; padding-bottom: 1rem; border-bottom: 2px solid var(--border); margin-bottom: var(--spacing-md);">
                        <h4 style="margin-bottom: 1rem; color: var(--text-secondary);">Reading Passage:</h4>
                        <div class="passage-text" style="font-family: var(--font-korean); font-size: 1.05rem; line-height: 1.9; background: var(--bg-primary); padding: var(--spacing-md); border-radius: var(--radius-md); margin-bottom: var(--spacing-md); white-space: pre-line; max-height: 200px; overflow-y: auto;">
                            ${question.passage}
                        </div>
                        <h4 style="margin-bottom: 0.5rem; color: var(--text-secondary); font-size: 1rem;">Questions about the passage:</h4>
                    </div>
                `;

                // Render all sub-questions
                let subQuestionsHTML = '';
                question.subquestions.forEach((subQ, idx) => {
                    subQuestionsHTML += `<div class="sub-question" style="margin-bottom: var(--spacing-lg); padding: var(--spacing-md); border-left: 3px solid var(--secondary); background: white;">`;
                    subQuestionsHTML += `<p style="font-weight: 600; margin-bottom: var(--spacing-sm);">Question ${idx + 1}:</p>`;

                    if (subQ.type === 'correctness') {
                        subQuestionsHTML += `<p class="question-korean" style="font-family: var(--font-korean); font-size: 1.2rem;">${subQ.question}</p>`;
                        subQuestionsHTML += `<p style="margin-top: 0.5rem; color: var(--text-secondary);">Is this correct?</p>`;
                        subQuestionsHTML += `
                            <div style="margin-top: var(--spacing-md);">
                                <div class="option" data-subq-index="${idx}" data-value="true">✓ Correct (O)</div>
                                <div class="option" data-subq-index="${idx}" data-value="false">✗ Incorrect (X)</div>
                            </div>
                        `;
                    } else if (subQ.type === 'fill') {
                        subQuestionsHTML += `<p class="question-korean" style="font-family: var(--font-korean); font-size: 1.2rem;">${subQ.sentence}</p>`;
                        subQuestionsHTML += `<div style="margin-top: var(--spacing-md);">`;
                        subQ.options.forEach((opt, optIdx) => {
                            subQuestionsHTML += `<div class="option" data-subq-index="${idx}" data-value="${optIdx}">${opt}</div>`;
                        });
                        subQuestionsHTML += `</div>`;
                    } else if (subQ.type === 'short-answer') {
                        subQuestionsHTML += `<p class="question-korean" style="font-family: var(--font-korean); font-size: 1.2rem; margin-bottom: 0.5rem;">${subQ.question}</p>`;
                        subQuestionsHTML += `<div style="background: #FFF9E6; padding: var(--spacing-md); border-radius: var(--radius-sm); border-left: 4px solid #FFD93D; margin-top: var(--spacing-md);">`;
                        subQuestionsHTML += `<p style="margin: 0; font-size: 0.95rem;"><strong>📝 Short Answer Question</strong></p>`;
                        subQuestionsHTML += `<p style="margin: 0.5rem 0 0 0; font-size: 0.9rem; color: var(--text-secondary);"> ${subQ.explanation}</p>`;
                        subQuestionsHTML += `</div>`;
                        // Mark as "answered" automatically since it's reference only
                    }

                    subQuestionsHTML += `</div>`;
                });

                optionsDiv.innerHTML = subQuestionsHTML;
                break;

            case 'correctness':
                contentDiv.innerHTML = `
                    <p class="question-korean">${question.question}</p>
                    <p>Is this sentence correct?</p>
                `;
                optionsDiv.innerHTML = `
                    <div class="option" data-value="true">✓ Correct (O)</div>
                    <div class="option" data-value="false">✗ Incorrect (X)</div>
                `;
                break;

            case 'synonym':
                contentDiv.innerHTML = `
                    <p>Select the <strong>synonym</strong> for:</p>
                    <p class="question-korean">${question.question}</p>
                `;
                optionsDiv.innerHTML = question.options.map((opt, i) => `
                    <div class="option" data-value="${i}">${opt}</div>
                `).join('');
                break;

            case 'antonym':
                contentDiv.innerHTML = `
                    <p>Select the <strong>antonym</strong> for:</p>
                    <p class="question-korean">${question.question}</p>
                `;
                optionsDiv.innerHTML = question.options.map((opt, i) => `
                    <div class="option" data-value="${i}">${opt}</div>
                `).join('');
                break;

            case 'fill':
                const sentenceWithBlank = question.sentence.replace('_____', '<span class="blank">_____</span>');
                contentDiv.innerHTML = `
                    <p>Fill in the blank:</p>
                    <p class="question-korean">${sentenceWithBlank}</p>
                    ${question.grammar ? `<p style="font-size: 0.9rem; color: #6C757D;">Grammar: ${question.grammar}</p>` : ''}
                `;
                optionsDiv.innerHTML = question.options.map((opt, i) => `
                    <div class="option" data-value="${i}">${opt}</div>
                `).join('');
                break;

            case 'error':
                contentDiv.innerHTML = `
                    <p>Select the correct version or "No error":</p>
                    <p class="question-korean">${question.sentence}</p>
                `;
                optionsDiv.innerHTML = question.options.map((opt, i) => `
                    <div class="option" data-value="${i}">${opt}</div>
                `).join('');
                break;

            case 'error-interactive':
                contentDiv.innerHTML = `
                    <p>Click on the word that needs correction:</p>
                    <div class="interactive-sentence" id="interactiveSentence"></div>
                `;

                // Render clickable words
                const sentenceDiv = document.getElementById('interactiveSentence');
                if (sentenceDiv) {
                    sentenceDiv.innerHTML = question.words.map((word, idx) => {
                        const classes = ['word'];
                        if (!word.correct) classes.push('correctable');
                        return `<span class="${classes.join(' ')}" data-word-index="${idx}">${word.text}</span>`;
                    }).join(' ');
                }

                optionsDiv.innerHTML = '<div id="correctionOptions" class="correction-options hidden"></div>';

                // Add click listeners to words
                setTimeout(() => {
                    document.querySelectorAll('.word.correctable').forEach(wordSpan => {
                        wordSpan.addEventListener('click', (e) => {
                            if (!this.answered) {
                                this.handleWordClick(e.target, question);
                            }
                        });
                    });
                }, 0);
                break;

            case 'conversation':
                contentDiv.innerHTML = `
                    <div class="question-context">
                        <p class="question-korean">${question.context}</p>
                    </div>
                    <p>Choose the most appropriate response:</p>
                `;
                optionsDiv.innerHTML = question.options.map((opt, i) => `
                    <div class="option" data-value="${i}">${opt}</div>
                `).join('');
                break;
        }

        // Add click listeners to options
        document.querySelectorAll('.option').forEach(option => {
            if (!this.answered) {
                option.addEventListener('click', () => {
                    this.selectOption(option);
                });
            }
        });

        // Restore previous selection if exists
        if (this.userAnswers[this.currentQuestionIndex] !== null) {
            const selectedValue = this.userAnswers[this.currentQuestionIndex];
            // For reading-passage, selectedValue is an object of answers
            if (question.type === 'reading-passage') {
                for (const subqIndex in selectedValue) {
                    const value = selectedValue[subqIndex];
                    const selectedOption = Array.from(document.querySelectorAll(`.option[data-subq-index="${subqIndex}"]`))
                        .find(opt => opt.getAttribute('data-value') === String(value));
                    if (selectedOption) {
                        selectedOption.classList.add('selected');
                    }
                }
            } else {
                const selectedOption = Array.from(document.querySelectorAll('.option'))
                    .find(opt => opt.getAttribute('data-value') === String(selectedValue));
                if (selectedOption) {
                    selectedOption.classList.add('selected');
                }
            }
        }
    }

    selectOption(option) {
        const subqIndex = option.getAttribute('data-subq-index');

        if (subqIndex !== null) { // This is a sub-question option
            // Remove previous selection for this sub-question
            document.querySelectorAll(`.option[data-subq-index="${subqIndex}"]`).forEach(opt => {
                opt.classList.remove('selected');
            });
        } else { // This is a regular question option
            // Remove previous selection for the main question
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
        }

        // Add selection to clicked option
        option.classList.add('selected');
    }

    handleWordClick(wordSpan, question) {
        const wordIndex = parseInt(wordSpan.getAttribute('data-word-index'));
        const word = question.words[wordIndex];

        if (word.correct) return; // Shouldn't happen, but just in case

        // Highlight clicked word
        document.querySelectorAll('.word').forEach(w => w.classList.remove('selected'));
        wordSpan.classList.add('selected');

        // Show correction options
        const optionsDiv = document.getElementById('correctionOptions');
        optionsDiv.classList.remove('hidden');
        optionsDiv.innerHTML = word.corrections.map((correction, idx) => `
            <div class="option correction-option" data-word-index="${wordIndex}" data-correction-index="${idx}">
                ${correction}
            </div>
        `).join('');

        // Add click listeners to correction options
        document.querySelectorAll('.correction-option').forEach(option => {
            option.addEventListener('click', () => {
                this.selectCorrectionOption(option, word, wordIndex);
            });
        });
    }

    selectCorrectionOption(option, word, wordIndex) {
        // Remove previous selection
        document.querySelectorAll('.correction-option').forEach(opt => {
            opt.classList.remove('selected');
        });

        // Select this option
        option.classList.add('selected');

        // Store the answer
        const correctionIndex = parseInt(option.getAttribute('data-correction-index'));
        this.userAnswers[this.currentQuestionIndex] = {
            wordIndex: wordIndex,
            correctionIndex: correctionIndex
        };
    }

    handleNextButton() {
        if (!this.answered) {
            // Check answer
            this.checkAnswer();
        } else {
            // Move to next question or show results
            if (this.currentQuestionIndex < this.currentTest.questions.length - 1) {
                this.currentQuestionIndex++;
                this.answered = false;
                this.displayQuestion();
            } else {
                this.showResults();
            }
        }
    }

    checkAnswer() {
        const question = this.currentTest.questions[this.currentQuestionIndex];
        let isCorrect = false;

        // Handle reading-passage type differently - check all sub-questions
        if (question.type === 'reading-passage') {
            // Count answerable questions (exclude short-answer type)  
            const answerableQuestions = question.subquestions.filter(sq => sq.type !== 'short-answer');
            const selectedOptions = document.querySelectorAll('.option.selected');

            if (selectedOptions.length !== answerableQuestions.length) {
                alert(`Please answer all questions about the passage (${selectedOptions.length}/${answerableQuestions.length} answered)`);
                return;
            }

            // Collect answers for all sub-questions
            let answers = {};
            selectedOptions.forEach(opt => {
                const subqIndex = parseInt(opt.getAttribute('data-subq-index'));
                const value = opt.getAttribute('data-value');
                answers[subqIndex] = value;
            });

            // Check each sub-question (skip short-answer types)
            let correctCount = 0;
            question.subquestions.forEach((subQ, idx) => {
                if (subQ.type === 'short-answer') {
                    // Short answer questions are always "correct" (reference only)
                    correctCount++;
                    return;
                }

                let subAnswer = answers[idx];
                let subCorrect = false;

                if (subQ.type === 'correctness') {
                    subAnswer = subAnswer === 'true';
                    subCorrect = subAnswer === subQ.correct;
                } else if (subQ.type === 'fill') {
                    subAnswer = parseInt(subAnswer);
                    subCorrect = subAnswer === subQ.answer;
                }

                if (subCorrect) correctCount++;
            });

            // Store answers
            this.userAnswers[this.currentQuestionIndex] = answers;
            isCorrect = correctCount === question.subquestions.length;

        } else if (question.type === 'error-interactive') {
            const answer = this.userAnswers[this.currentQuestionIndex];
            if (!answer) {
                alert('Please select a word and choose a correction');
                return;
            }

            // Find the incorrect word
            const incorrectWord = question.words.find(w => !w.correct);
            const incorrectIndex = question.words.indexOf(incorrectWord);

            isCorrect = answer.wordIndex === incorrectIndex &&
                answer.correctionIndex === incorrectWord.correctAnswer;

            // Already stored in userAnswers
        } else {
            const selectedOption = document.querySelector('.option.selected');
            if (!selectedOption) {
                alert('Please select an answer');
                return;
            }

            let userAnswer;
            // Convert to appropriate type
            if (question.type === 'correctness') {
                userAnswer = selectedOption.getAttribute('data-value') === 'true';
            } else {
                userAnswer = parseInt(selectedOption.getAttribute('data-value'));
            }

            // Store answer
            this.userAnswers[this.currentQuestionIndex] = userAnswer;

            // Check if correct
            isCorrect = question.type === 'correctness'
                ? userAnswer === question.correct
                : userAnswer === question.answer;
        }

        // SET ANSWERED FLAG - THIS WAS MISSING!
        this.answered = true;

        // Update score
        if (isCorrect) {
            this.score.correct++;
        } else {
            this.score.incorrect++;
        }

        // Track by type
        if (!this.score.byType[question.type]) {
            this.score.byType[question.type] = { correct: 0, total: 0 };
        }
        this.score.byType[question.type].total++;
        if (isCorrect) {
            this.score.byType[question.type].correct++;
        }

        // Show feedback
        this.showFeedback(isCorrect, question);

        // Update options display
        document.querySelectorAll('.option').forEach(option => {
            option.classList.add('disabled');
        });

        // Highlight correct answers based on question type
        if (question.type === 'reading-passage') {
            // Highlight correct answers for each sub-question
            question.subquestions.forEach((subQ, idx) => {
                const subOptions = document.querySelectorAll(`[data-subq-index="${idx}"]`);
                subOptions.forEach(opt => {
                    const value = opt.getAttribute('data-value');
                    let isCorrectOption = false;

                    if (subQ.type === 'correctness') {
                        isCorrectOption = value === String(subQ.correct);
                    } else if (subQ.type === 'fill') {
                        isCorrectOption = parseInt(value) === subQ.answer;
                    }

                    if (isCorrectOption) {
                        opt.classList.add('correct');
                    }
                    if (opt.classList.contains('selected') && !isCorrectOption) {
                        opt.classList.add('incorrect');
                    }
                });
            });
        } else if (question.type === 'correctness') {
            const correctOption = Array.from(document.querySelectorAll('.option'))
                .find(opt => opt.getAttribute('data-value') === String(question.correct));
            if (correctOption) {
                correctOption.classList.add('correct');
            }
        } else if (question.type === 'error-interactive') {
            // Highlight the correct word and correction
            const incorrectWord = question.words.find(w => !w.correct);
            const incorrectIndex = question.words.indexOf(incorrectWord);

            // Highlight the incorrect word in the sentence
            const wordSpans = document.querySelectorAll('#interactiveSentence .word');
            wordSpans.forEach((span, idx) => {
                if (idx === incorrectIndex) {
                    span.classList.add('correct'); // Mark the word that *should* be corrected
                }
            });

            // Highlight the correct correction option
            const correctCorrectionOption = document.querySelector(`.correction-option[data-word-index="${incorrectIndex}"][data-correction-index="${incorrectWord.correctAnswer}"]`);
            if (correctCorrectionOption) {
                correctCorrectionOption.classList.add('correct');
            }

            // If user selected a wrong correction, mark it incorrect
            const userAnswer = this.userAnswers[this.currentQuestionIndex];
            if (userAnswer && (userAnswer.wordIndex !== incorrectIndex || userAnswer.correctionIndex !== incorrectWord.correctAnswer)) {
                const userSelectedCorrectionOption = document.querySelector(`.correction-option[data-word-index="${userAnswer.wordIndex}"][data-correction-index="${userAnswer.correctionIndex}"]`);
                if (userSelectedCorrectionOption) {
                    userSelectedCorrectionOption.classList.add('incorrect');
                }
            }

        } else {
            const correctOption = document.querySelectorAll('.option')[question.answer];
            if (correctOption) {
                correctOption.classList.add('correct');
            }
        }

        // Mark selected answer
        if (!isCorrect) {
            selectedOption.classList.add('incorrect');
        }

        // Update button
        document.getElementById('nextBtn').textContent =
            this.currentQuestionIndex === this.currentTest.questions.length - 1 ? 'Show Results' : 'Next';
    }

    showFeedback(isCorrect, question) {
        const feedbackDiv = document.getElementById('feedback');
        feedbackDiv.className = `feedback ${isCorrect ? 'correct' : 'incorrect'} show`;

        feedbackDiv.innerHTML = `
            <div class="feedback-title">
                ${isCorrect ? '✓ Correct!' : '✗ Incorrect'}
            </div>
            <div class="feedback-explanation">
                ${question.explanation}
            </div>
        `;
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.answered = this.userAnswers[this.currentQuestionIndex] !== null;
            this.displayQuestion();
        }
    }

    showResults() {
        this.showScreen('resultsScreen');

        const totalQuestions = this.currentTest.questions.length;
        const percentage = Math.round((this.score.correct / totalQuestions) * 100);

        document.getElementById('scorePercentage').textContent = `${percentage}%`;
        document.getElementById('correctCount').textContent = this.score.correct;
        document.getElementById('incorrectCount').textContent = this.score.incorrect;
        document.getElementById('totalCount').textContent = totalQuestions;

        // Performance breakdown
        const breakdownDiv = document.getElementById('performanceBreakdown');
        const typeNames = {
            'correctness': 'Correctness (X, O)',
            'synonym': 'Synonyms',
            'antonym': 'Antonyms',
            'fill': 'Fill in the Blank',
            'error': 'Error Correction',
            'error-interactive': 'Error Correction (Interactive)',
            'conversation': 'Conversations'
        };

        let breakdownHTML = '<h3 class="breakdown-title">Performance by Type</h3>';

        for (const [type, stats] of Object.entries(this.score.byType)) {
            const typePercentage = Math.round((stats.correct / stats.total) * 100);
            breakdownHTML += `
                <div class="breakdown-item">
                    <span>${typeNames[type]}</span>
                    <span><strong>${stats.correct}/${stats.total}</strong> (${typePercentage}%)</span>
                </div>
            `;
        }

        breakdownDiv.innerHTML = breakdownHTML;
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }
}

// Initialize the quiz application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new KoreanQuiz();
});
