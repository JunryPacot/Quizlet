function renderQuestion() {
            questionIndex++;
            document.getElementById('question').innerHTML = `<i class="fas fa-question-circle"></i> ${currentQuestion.question}`;
            const optionsDiv = document.getElementById('options');
            optionsDiv.innerHTML = '';
            // Shuffle options for better UX
            const shuffledOptions = [...currentQuestion.options].sort(() => Math.random() - 0.5);
            shuffledOptions.forEach(option => {
                const btn = document.createElement('button');
                btn.className = 'option';
                btn.innerHTML = `<i class="fas fa-circle-thin"></i> ${option}`;
                btn.onclick = () => selectOption(btn, option);
                optionsDiv.appendChild(btn);
            });
            document.getElementById('submit').style.display = 'flex';
            document.getElementById('next').style.display = 'none';
            document.getElementById('feedback').style.display = 'none';
            selectedOption = null;
            // Reset option styles
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected', 'correct', 'incorrect');
                opt.style.borderColor = '#e2e8f0';
                opt.style.background = 'white';
                opt.style.color = '#333';
                opt.style.transform = 'none';
                opt.disabled = false;
            });
            updateProgress();
            totalQuestions = questionIndex;
            updateScore();
        }

        function selectOption(btn, option) {
            document.querySelectorAll('.option').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedOption = option;
        }

        function startTimer() {
            currentTimer = 10;
            document.getElementById('timer').textContent = currentTimer;
            if (timerInterval) clearInterval(timerInterval);
            timerInterval = setInterval(() => {
                currentTimer--;
                document.getElementById('timer').textContent = currentTimer;
                if (currentTimer <= 0) {
                    clearInterval(timerInterval);
                    if (!selectedOption) {
                        // Auto-submit as wrong for missing answer
                        selectedOption = null; // Treat as wrong
                        submitAnswer(true); // true for timeout
                    }
                }
            }, 1000);
        }

        function submitAnswer(isTimeout = false) {
            clearInterval(timerInterval);
            if (!isTimeout && !selectedOption) {
                alert('Please select an option!');
                startTimer(); // Restart timer
                return;
            }
            const feedback = document.getElementById('feedback');
            let isCorrect = false;
            if (!isTimeout) {
                isCorrect = selectedOption === currentQuestion.correct_answer;
            }
            if (isCorrect) {
                correctAnswers++;
                feedback.innerHTML = '<i class="fas fa-check-circle"></i> 🎉 Correct! Well done! 🎉';
                feedback.className = 'correct';
                // Trigger confetti
                createConfetti();
            } else {
                wrongAnswers++;
                if (isTimeout) {
                    feedback.innerHTML = '<i class="fas fa-clock"></i> ⏰ Time\'s up! No answer selected.';
                } else {
                    feedback.innerHTML = `<i class="fas fa-times-circle"></i> ❌ Incorrect! The correct answer is: <strong>${currentQuestion.correct_answer}</strong>`;
                }
                feedback.className = 'incorrect';
            }
            feedback.style.display = 'block';

            // Highlight options with animation
            setTimeout(() => {
                document.querySelectorAll('.option').forEach(btn => {
                    const text = btn.innerHTML.replace(/<i[^>]*>.*?<\/i>\s*/, '').trim();
                    if (text === currentQuestion.correct_answer) {
                        btn.classList.add('correct');
                        btn.innerHTML = `<i class="fas fa-check"></i> ${text}`;
                    } else if (text === selectedOption && !isCorrect) {
                        btn.classList.add('incorrect');
                        btn.innerHTML = `<i class="fas fa-times"></i> ${text}`;
                    }
                    btn.disabled = true;
                });
            }, 300);

            updateScore();
            document.getElementById('submit').style.display = 'none';
            document.getElementById('next').style.display = 'flex';
        }

        function nextQuestion() {
            fetchQuestion();
        }

        function updateScore() {
            document.getElementById('totalQuestions').textContent = totalQuestions;
            document.getElementById('correctAnswers').textContent = correctAnswers;
            document.getElementById('wrongAnswers').textContent = wrongAnswers;
        }

        function updateProgress() {
            const progress = (questionIndex / maxQuestions) * 100;
            document.getElementById('progressFill').style.width = `${progress}%`;
        }

        function showResults() {
            const percentage = Math.round((correctAnswers / maxQuestions) * 100);
            document.getElementById('finalScore').textContent = `${percentage}%`;
            document.getElementById('finalTotal').textContent = maxQuestions;
            document.getElementById('finalCorrect').textContent = correctAnswers;
            document.getElementById('finalWrong').textContent = wrongAnswers;
            document.getElementById('quiz-container').style.display = 'none';
            document.getElementById('results-container').style.display = 'block';
        }

        function playAgain() {
            totalQuestions = 0;
            correctAnswers = 0;
            wrongAnswers = 0;
            questionIndex = 0;
            quizStarted = false;
            document.getElementById('results-container').style.display = 'none';
            document.getElementById('quiz-container').style.display = 'block';
            document.getElementById('start-screen').style.display = 'block';
            document.getElementById('top-bar').style.display = 'none';
            document.getElementById('score-board').style.display = 'none';
            document.getElementById('question').style.display = 'none';
            document.getElementById('options').style.display = 'none';
            document.getElementById('action-buttons').style.display = 'none';
            document.getElementById('progressFill').style.width = '0%';
            if (timerInterval) clearInterval(timerInterval);
        }

        function createConfetti() {
            const confetti = document.getElementById('confetti');
            confetti.innerHTML = '';
            const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b'];
            for (let i = 0; i < 30; i++) {
                const piece = document.createElement('div');
                piece.className = 'confetti-piece';
                piece.style.left = Math.random() * 100 + 'vw';
                piece.style.background = colors[Math.floor(Math.random() * colors.length)];
                piece.style.animationDelay = Math.random() * 3 + 's';
                piece.style.animationDuration = (Math.random() * 3 + 2) + 's';
                confetti.appendChild(piece);
            }
            setTimeout(() => {
                confetti.innerHTML = '';
            }, 5000);
}
                  
