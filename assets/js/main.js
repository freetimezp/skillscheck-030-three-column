/* =========================================
   FRONTIER ACADEMY
   SKILL CHECK 030 — THREE-COLUMN LAYOUT
   PART 08 — MAIN APPLICATION CONTROLLER
========================================= */

import { QUESTIONS, QUIZ_CONFIG } from "./questions.js";

import { createQuiz } from "./quiz.js";

import { createTimer } from "./timer.js";

import { getHistory, getBest, getAttempts } from "./storage.js";

import { buildResults } from "./results.js";

/* =========================================
   01. DOM ELEMENTS
========================================= */

const DOM = {
    // Main layout
    topbar: document.getElementById("topbar"),
    workspace: document.getElementById("quizWorkspace"),
    quizContent: document.getElementById("quizContent"),
    resultsScreen: document.getElementById("resultsScreen"),

    // Question information
    questionNumber: document.getElementById("questionNumber"),
    categoryIcon: document.getElementById("categoryIcon"),
    questionCategory: document.getElementById("questionCategory"),
    questionTitle: document.getElementById("questionTitle"),
    questionDescription: document.getElementById("questionDescription"),
    questionVisual: document.getElementById("questionVisual"),

    // Answers
    answerInstruction: document.getElementById("answerInstruction"),
    answerType: document.getElementById("answerType"),
    answersList: document.getElementById("answersList"),

    // Feedback
    feedbackPanel: document.getElementById("feedbackPanel"),
    feedbackTitle: document.getElementById("feedbackTitle"),
    feedbackText: document.getElementById("feedbackText"),

    // Navigation
    previousButton: document.getElementById("previousButton"),
    nextButton: document.getElementById("nextButton"),
    checkButton: document.getElementById("checkButton"),

    // Progress
    progressCount: document.getElementById("progressCount"),
    progressBar: document.getElementById("progressBar"),
    progressPercentage: document.getElementById("progressPercentage"),
    answeredCount: document.getElementById("answeredCount"),
    questionMap: document.getElementById("questionMap"),

    // Score
    currentScore: document.getElementById("currentScore"),
    correctCount: document.getElementById("correctCount"),
    incorrectCount: document.getElementById("incorrectCount"),

    // Timer
    timerDisplay: document.getElementById("timerDisplay"),

    // Personal record
    bestScore: document.getElementById("bestScore"),

    // Results
    resultsTitle: document.getElementById("resultsTitle"),
    resultsDescription: document.getElementById("resultsDescription"),
    finalScore: document.getElementById("finalScore"),
    finalPercentage: document.getElementById("finalPercentage"),
    finalCorrect: document.getElementById("finalCorrect"),
    finalIncorrect: document.getElementById("finalIncorrect"),
    finalTime: document.getElementById("finalTime"),

    // Results actions
    reviewButton: document.getElementById("reviewButton"),
    retryButton: document.getElementById("retryButton"),

    // History
    historySection: document.getElementById("historySection"),
    historyCount: document.getElementById("historyCount"),
    historyList: document.getElementById("historyList"),

    // Modal
    confirmModal: document.getElementById("confirmModal"),
    modalTitle: document.getElementById("modalTitle"),
    modalDescription: document.getElementById("modalDescription"),
    cancelModal: document.getElementById("cancelModal"),
    confirmModalButton: document.getElementById("confirmModalButton"),

    // Mobile navigation
    leftSidebar: document.getElementById("leftSidebar"),
    rightSidebar: document.getElementById("rightSidebar"),
    menuToggle: document.getElementById("menuToggle"),
    mobileOverlay: document.getElementById("mobileOverlay"),

    // Sound
    soundToggle: document.getElementById("soundToggle"),
};

/* =========================================
   02. APPLICATION STATE
========================================= */

const APP = {
    quiz: null,
    timer: null,

    finished: false,
    soundEnabled: false,

    currentResults: null,

    audioContext: null,

    modalAction: null,
};

/* =========================================
   03. HELPERS
========================================= */

function formatNumber(value) {
    return String(value).padStart(2, "0");
}

function formatDate(dateString) {
    if (!dateString) {
        return "--";
    }

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return "--";
    }

    return new Intl.DateTimeFormat("en", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(date);
}

function formatTime(seconds = 0) {
    const safeSeconds = Math.max(0, Math.floor(Number(seconds) || 0));

    const minutes = Math.floor(safeSeconds / 60);
    const remainingSeconds = safeSeconds % 60;

    return `${formatNumber(minutes)}:${formatNumber(remainingSeconds)}`;
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

function setText(element, value) {
    if (element) {
        element.textContent = value;
    }
}

function setHidden(element, hidden) {
    if (element) {
        element.hidden = hidden;
    }
}

/* =========================================
   04. SOUND EFFECTS
========================================= */

function playSound(type = "click") {
    if (!APP.soundEnabled) {
        return;
    }

    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;

        if (!AudioContext) {
            return;
        }

        if (!APP.audioContext) {
            APP.audioContext = new AudioContext();
        }

        if (APP.audioContext.state === "suspended") {
            APP.audioContext.resume();
        }

        const oscillator = APP.audioContext.createOscillator();

        const gain = APP.audioContext.createGain();

        const settings = {
            click: {
                frequency: 420,
                duration: 0.06,
            },

            correct: {
                frequency: 660,
                duration: 0.15,
            },

            incorrect: {
                frequency: 220,
                duration: 0.18,
            },

            complete: {
                frequency: 880,
                duration: 0.3,
            },
        };

        const sound = settings[type] || settings.click;

        oscillator.type = "sine";

        oscillator.frequency.setValueAtTime(
            sound.frequency,
            APP.audioContext.currentTime,
        );

        gain.gain.setValueAtTime(0.08, APP.audioContext.currentTime);

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            APP.audioContext.currentTime + sound.duration,
        );

        oscillator.connect(gain);
        gain.connect(APP.audioContext.destination);

        oscillator.start();

        oscillator.stop(APP.audioContext.currentTime + sound.duration);
    } catch (error) {
        console.warn("[Frontier] Sound unavailable:", error);
    }
}

/* =========================================
   05. TIMER INITIALIZATION
========================================= */

function initializeTimer() {
    APP.timer = createTimer({
        interval: 250,

        onTick: ({ formatted }) => {
            setText(DOM.timerDisplay, formatted);
        },
    });

    APP.timer.start();
}

/* =========================================
   06. QUIZ INITIALIZATION
========================================= */

function initializeQuiz() {
    APP.quiz = createQuiz();

    APP.finished = false;

    renderQuestion();

    renderProgress();

    renderQuestionMap();

    renderScore();

    renderBestScore();

    renderHistory();

    initializeTimer();
}

/* =========================================
   07. RENDER QUESTION
========================================= */

function renderQuestion() {
    const questionState = APP.quiz.getQuestionState();

    if (!questionState) {
        return;
    }

    const { question, selectedAnswers, submitted, result, index } =
        questionState;

    const total = APP.quiz.getProgress().total;

    // Question number
    setText(
        DOM.questionNumber,
        `${formatNumber(index + 1)} / ${formatNumber(total)}`,
    );

    // Category
    setText(DOM.questionCategory, question.category.toUpperCase());

    // Category icon
    if (DOM.categoryIcon) {
        DOM.categoryIcon.innerHTML = "";

        const icon = createElement("i");

        icon.className = question.icon || "fa-solid fa-layer-group";

        DOM.categoryIcon.appendChild(icon);
    }

    // Question title
    setText(DOM.questionTitle, question.title);

    // Description
    setText(DOM.questionDescription, question.description);

    // Question visual
    renderQuestionVisual(question);

    // Answer instructions
    const isMultiple = question.type === "multiple";

    setText(
        DOM.answerInstruction,
        isMultiple ? "SELECT ALL CORRECT ANSWERS" : "SELECT ONE ANSWER",
    );

    setText(DOM.answerType, isMultiple ? "MULTIPLE CHOICE" : "SINGLE CHOICE");

    // Render options
    renderAnswers(question, selectedAnswers, submitted, result);

    // Feedback
    renderFeedback(question, submitted, result);

    // Navigation
    updateNavigation(submitted);

    // Refresh sidebar
    renderProgress();
    renderQuestionMap();
    renderScore();
}

/* =========================================
   08. RENDER QUESTION VISUAL
========================================= */

function renderQuestionVisual(question) {
    if (!DOM.questionVisual) {
        return;
    }

    DOM.questionVisual.replaceChildren();

    const visual = question.visual;

    if (!visual) {
        setHidden(DOM.questionVisual, true);

        return;
    }

    setHidden(DOM.questionVisual, false);

    if (visual.type === "code") {
        const heading = createElement(
            "div",
            "question-visual__label",
            visual.label || "CODE EXAMPLE",
        );

        const pre = createElement("pre", "question-visual__code");

        const code = createElement("code");

        code.textContent = visual.content || "";

        pre.appendChild(code);

        DOM.questionVisual.append(heading, pre);

        return;
    }

    // Generic text visual
    const content = createElement(
        "div",
        "question-visual__content",
        visual.content || "",
    );

    DOM.questionVisual.appendChild(content);
}

/* =========================================
   09. RENDER ANSWERS
========================================= */

function renderAnswers(question, selectedAnswers, submitted, result) {
    DOM.answersList.replaceChildren();

    const isMultiple = question.type === "multiple";

    question.answers.forEach((answer, index) => {
        const selected = selectedAnswers.includes(answer.id);

        const correct = question.correctAnswers.includes(answer.id);

        const option = createElement("button", "answer-option");

        option.type = "button";

        option.dataset.answerId = answer.id;

        option.setAttribute("aria-pressed", String(selected));

        option.disabled = submitted;

        if (selected) {
            option.classList.add("is-selected");
        }

        if (submitted) {
            if (correct) {
                option.classList.add("is-correct");
            }

            if (selected && !correct) {
                option.classList.add("is-incorrect");
            }

            if (!selected && correct) {
                option.classList.add("is-missed");
            }
        }

        // Option marker
        const marker = createElement(
            "span",
            isMultiple ? "answer-option__checkbox" : "answer-option__radio",
        );

        if (isMultiple) {
            const markerIcon = createElement("i");

            markerIcon.className = selected ? "fa-solid fa-check" : "";

            marker.appendChild(markerIcon);
        } else {
            marker.textContent = String.fromCharCode(65 + index);
        }

        // Answer text
        const text = createElement("span", "answer-option__text", answer.text);

        // Result indicator
        const indicator = createElement("span", "answer-option__indicator");

        if (submitted) {
            const icon = createElement("i");

            if (correct) {
                icon.className = "fa-solid fa-check";
            } else if (selected) {
                icon.className = "fa-solid fa-xmark";
            }

            indicator.appendChild(icon);
        }

        option.append(marker, text, indicator);

        DOM.answersList.appendChild(option);
    });

    // Prevent accidental duplicate submissions
    if (result) {
        DOM.answersList.dataset.submitted = "true";
    } else {
        DOM.answersList.dataset.submitted = "false";
    }
}

/* =========================================
   10. ANSWER SELECTION
========================================= */

function handleAnswerSelection(event) {
    const option = event.target.closest("[data-answer-id]");

    if (!option || APP.finished) {
        return;
    }

    const answerId = option.dataset.answerId;

    const success = APP.quiz.selectAnswer(answerId);

    if (!success) {
        return;
    }

    playSound("click");

    renderQuestion();

    renderQuestionMap();
}

/* =========================================
   11. SUBMIT ANSWER
========================================= */

function handleCheckAnswer() {
    if (APP.finished) {
        return;
    }

    const result = APP.quiz.submitAnswer();

    if (!result.success) {
        if (result.reason === "no-answer") {
            showFeedback(
                "SELECT AN ANSWER",
                "Choose at least one option before checking your answer.",
                "neutral",
            );
        }

        return;
    }

    playSound(result.correct ? "correct" : "incorrect");

    renderQuestion();

    renderProgress();

    renderQuestionMap();

    renderScore();
}

/* =========================================
   12. FEEDBACK
========================================= */

function renderFeedback(question, submitted, result) {
    if (!submitted || !result) {
        setHidden(DOM.feedbackPanel, true);

        return;
    }

    setHidden(DOM.feedbackPanel, false);

    const title = result.correct ? "WELL DONE, PIONEER!" : "NOT QUITE RIGHT";

    const explanation = question.explanation || "";

    setText(DOM.feedbackTitle, title);

    setText(DOM.feedbackText, explanation);

    DOM.feedbackPanel.classList.toggle("is-correct", result.correct);

    DOM.feedbackPanel.classList.toggle("is-incorrect", !result.correct);

    const iconContainer = DOM.feedbackPanel.querySelector(
        ".feedback-panel__icon",
    );

    if (iconContainer) {
        const icon = createElement("i");

        icon.className = result.correct
            ? "fa-solid fa-circle-check"
            : "fa-solid fa-circle-xmark";

        iconContainer.replaceChildren(icon);
    }
}

function showFeedback(title, message, type = "neutral") {
    setHidden(DOM.feedbackPanel, false);

    setText(DOM.feedbackTitle, title);

    setText(DOM.feedbackText, message);

    DOM.feedbackPanel.classList.toggle("is-correct", type === "success");

    DOM.feedbackPanel.classList.toggle("is-incorrect", type === "error");

    const iconContainer = DOM.feedbackPanel.querySelector(
        ".feedback-panel__icon",
    );

    if (iconContainer) {
        const icon = createElement("i");

        icon.className =
            type === "success"
                ? "fa-solid fa-circle-check"
                : type === "error"
                  ? "fa-solid fa-circle-xmark"
                  : "fa-solid fa-circle-info";

        iconContainer.replaceChildren(icon);
    }
}

/* =========================================
   13. NAVIGATION STATE
========================================= */

function updateNavigation(submitted) {
    const progress = APP.quiz.getProgress();

    const isLast = progress.current === progress.total;

    DOM.previousButton.disabled = progress.current === 1;

    DOM.checkButton.disabled = submitted;

    DOM.checkButton.hidden = submitted;

    DOM.nextButton.hidden = !submitted;

    setText(DOM.nextButton, isLast ? "FINISH MISSION" : "NEXT");

    const nextIcon = createElement("i");

    nextIcon.className = isLast
        ? "fa-solid fa-flag-checkered"
        : "fa-solid fa-arrow-right";

    DOM.nextButton.appendChild(nextIcon);
}

/* =========================================
   14. PREVIOUS QUESTION
========================================= */

function handlePrevious() {
    if (APP.finished) {
        return;
    }

    const success = APP.quiz.previousQuestion();

    if (!success) {
        return;
    }

    playSound("click");

    renderQuestion();
}

/* =========================================
   15. NEXT QUESTION
========================================= */

function handleNext() {
    if (APP.finished) {
        return;
    }

    const progress = APP.quiz.getProgress();

    const isLast = progress.current === progress.total;

    if (isLast) {
        finishMission();

        return;
    }

    const success = APP.quiz.nextQuestion();

    if (!success) {
        return;
    }

    playSound("click");

    renderQuestion();
}

/* =========================================
   16. QUESTION MAP
   Updated — Correct / Incorrect States
========================================= */

function renderQuestionMap() {
    const map = APP.quiz.getQuestionMap();

    const review = APP.quiz.getReviewData();

    DOM.questionMap.replaceChildren();

    map.forEach((item) => {
        const reviewItem = review.find(
            (question) => question.index === item.index,
        );

        let status = item.status;

        // Use the actual submitted result when available.
        if (reviewItem?.submitted) {
            status = reviewItem.correct ? "correct" : "incorrect";
        }

        const button = createElement(
            "button",
            "question-map__item",
            String(item.number),
        );

        button.type = "button";

        button.dataset.questionIndex = item.index;

        button.setAttribute("aria-label", `Question ${item.number}: ${status}`);

        button.classList.add(`is-${status}`);

        if (item.current) {
            button.classList.add("is-current");
            button.setAttribute("aria-current", "step");
        }

        DOM.questionMap.appendChild(button);
    });
}

function handleQuestionMap(event) {
    const button = event.target.closest("[data-question-index]");

    if (!button || APP.finished) {
        return;
    }

    const index = Number(button.dataset.questionIndex);

    const success = APP.quiz.jumpToQuestion(index);

    if (!success) {
        return;
    }

    closeMobileNavigation();

    playSound("click");

    renderQuestion();
}

/* =========================================
   17. PROGRESS DISPLAY
========================================= */

function renderProgress() {
    const progress = APP.quiz.getProgress();

    setText(DOM.progressCount, progress.answered);

    setText(DOM.progressPercentage, `${progress.percentage}% COMPLETED`);

    setText(DOM.answeredCount, `${progress.answered} ANSWERED`);

    DOM.progressBar.style.width = `${progress.percentage}%`;
}

/* =========================================
   18. SCORE DISPLAY
========================================= */

function renderScore() {
    const state = APP.quiz.getState();

    const review = APP.quiz.getReviewData();

    const correct = review.filter(
        (item) => item.submitted && item.correct,
    ).length;

    const incorrect = review.filter(
        (item) => item.submitted && !item.correct,
    ).length;

    setText(DOM.currentScore, state.score);

    setText(DOM.correctCount, correct);

    setText(DOM.incorrectCount, incorrect);
}

/* =========================================
   19. PERSONAL BEST
========================================= */

function renderBestScore() {
    const best = getBest();

    if (!best || !Object.keys(best).length) {
        setText(DOM.bestScore, "-- / 20");

        return;
    }

    setText(DOM.bestScore, `${best.score} / ${best.total}`);
}

/* =========================================
   20. FINISH MISSION
========================================= */

function finishMission() {
    if (APP.finished) {
        return;
    }

    const progress = APP.quiz.getProgress();

    if (progress.answered !== progress.total) {
        return;
    }

    // Stop timer before finalizing the quiz.
    APP.timer.stop();

    // Finalize quiz and save the attempt.
    const quizResults = APP.quiz.nextQuestion();

    if (
        !quizResults ||
        typeof quizResults !== "object" ||
        !quizResults.completed
    ) {
        APP.timer.start();
        return;
    }

    APP.finished = true;

    // The timer provides the displayed completion time.
    quizResults.duration = APP.timer.getSeconds();

    // Build detailed performance report.
    APP.currentResults = buildResults(quizResults, {
        duration: APP.timer.getSeconds(),
    });

    playSound("complete");

    renderResults(APP.currentResults);

    renderHistory();

    renderBestScore();

    setHidden(DOM.workspace, true);

    setHidden(DOM.resultsScreen, false);

    DOM.resultsScreen.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
}

/* =========================================
   21. RESULTS SCREEN
========================================= */

function renderResults(results) {
    const grade = results.grade;

    setText(DOM.resultsTitle, grade.label.toUpperCase());

    setText(DOM.resultsDescription, grade.message);

    setText(DOM.finalScore, results.score);

    setText(DOM.finalPercentage, `${results.percentage}%`);

    setText(DOM.finalCorrect, results.statistics.correct);

    setText(DOM.finalIncorrect, results.statistics.incorrect);

    setText(DOM.finalTime, results.time.formatted);

    // Remove old dynamically generated review.
    const oldReview = document.getElementById("answerReviewPanel");

    oldReview?.remove();

    // Add detailed report below results.
    renderDetailedResults(results);
}

/* =========================================
   22. DETAILED RESULTS
========================================= */

function renderDetailedResults(results) {
    const panel = createElement("div", "answer-review-panel");

    panel.id = "answerReviewPanel";

    // Grade summary
    const gradeHeading = createElement("div", "answer-review-panel__heading");

    const gradeTitle = createElement(
        "h3",
        "",
        `${results.grade.rank} RANK — ${results.grade.label}`,
    );

    const gradeDescription = createElement("p", "", results.grade.message);

    gradeHeading.append(gradeTitle, gradeDescription);

    panel.appendChild(gradeHeading);

    // Category analysis
    const categorySection = createElement(
        "section",
        "results-category-analysis",
    );

    categorySection.appendChild(
        createElement("h3", "", "CATEGORY PERFORMANCE"),
    );

    results.categories.forEach((category) => {
        const item = createElement("div", "results-category");

        const header = createElement("div", "results-category__header");

        const name = createElement("span", "", category.name);

        const value = createElement("strong", "", `${category.percentage}%`);

        header.append(name, value);

        const track = createElement("div", "results-category__track");

        const fill = createElement("div", "results-category__fill");

        fill.style.width = `${category.percentage}%`;

        track.appendChild(fill);

        item.append(header, track);

        categorySection.appendChild(item);
    });

    panel.appendChild(categorySection);

    // Recommendations
    const recommendations = createElement("section", "results-recommendations");

    recommendations.appendChild(createElement("h3", "", "YOUR NEXT STEPS"));

    results.recommendations.forEach((recommendation) => {
        const item = createElement(
            "div",
            `recommendation-card recommendation-card--${recommendation.type}`,
        );

        item.appendChild(createElement("strong", "", recommendation.title));

        item.appendChild(createElement("p", "", recommendation.message));

        recommendations.appendChild(item);
    });

    panel.appendChild(recommendations);

    // Review heading
    const reviewHeading = createElement(
        "h3",
        "answer-review-panel__title",
        "QUESTION REVIEW",
    );

    panel.appendChild(reviewHeading);

    // Individual answer review
    results.answerReview.forEach((item) => {
        const details = createElement(
            "details",
            `review-item review-item--${item.status}`,
        );

        const summary = createElement("summary", "review-item__summary");

        const number = createElement(
            "span",
            "review-item__number",
            formatNumber(item.number),
        );

        const title = createElement(
            "span",
            "review-item__question",
            item.title,
        );

        const status = createElement(
            "span",
            "review-item__status",
            item.status.toUpperCase(),
        );

        summary.append(number, title, status);

        details.appendChild(summary);

        const body = createElement("div", "review-item__body");

        // Selected answers
        body.appendChild(createElement("h4", "", "YOUR ANSWERS"));

        const selectedList = createElement("ul");

        if (item.selectedTexts.length === 0) {
            selectedList.appendChild(
                createElement("li", "", "No answer submitted."),
            );
        } else {
            item.selectedTexts.forEach((answer) => {
                selectedList.appendChild(createElement("li", "", answer));
            });
        }

        body.appendChild(selectedList);

        // Correct answers
        body.appendChild(createElement("h4", "", "CORRECT ANSWERS"));

        const correctList = createElement("ul");

        item.correctTexts.forEach((answer) => {
            correctList.appendChild(createElement("li", "", answer));
        });

        body.appendChild(correctList);

        // Explanation
        body.appendChild(createElement("h4", "", "EXPLANATION"));

        body.appendChild(
            createElement("p", "review-item__explanation", item.explanation),
        );

        details.appendChild(body);

        panel.appendChild(details);
    });

    DOM.resultsScreen.appendChild(panel);
}

/* =========================================
   23. REVIEW BUTTON
========================================= */

function handleReview() {
    const reviewPanel = document.getElementById("answerReviewPanel");

    if (!reviewPanel) {
        return;
    }

    reviewPanel.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });

    playSound("click");
}

/* =========================================
   24. HISTORY TABLE
========================================= */

function renderHistory() {
    const history = getHistory();

    const attempts = getAttempts();

    DOM.historyList.replaceChildren();

    setText(DOM.historyCount, `${attempts} ATTEMPTS`);

    if (!history.length) {
        const row = createElement("tr", "history-empty");

        const cell = createElement(
            "td",
            "",
            "No missions completed yet. Your first adventure awaits.",
        );

        cell.colSpan = 6;

        row.appendChild(cell);

        DOM.historyList.appendChild(row);

        return;
    }

    history.forEach((attempt, index) => {
        const row = createElement("tr");

        const cells = [
            `#${attempts - index}`,
            formatDate(attempt.completedAt),
            `${attempt.score} / ${attempt.total}`,
            `${attempt.percentage}%`,
            formatTime(attempt.duration),
        ];

        cells.forEach((value) => {
            row.appendChild(createElement("td", "", value));
        });

        const statusCell = createElement("td");

        const status = createElement(
            "span",
            "history-status",
            attempt.percentage >= 70 ? "PASSED" : "PRACTICE",
        );

        status.classList.add(
            attempt.percentage >= 70 ? "is-passed" : "is-practice",
        );

        statusCell.appendChild(status);

        row.appendChild(statusCell);

        DOM.historyList.appendChild(row);
    });
}

/* =========================================
   25. RESTART MODAL
========================================= */

function openRestartModal() {
    if (APP.finished) {
        restartMission();
        return;
    }

    const hasProgress = APP.quiz.getProgress().answered > 0;

    if (!hasProgress) {
        restartMission();
        return;
    }

    APP.modalAction = restartMission;

    setText(DOM.modalTitle, "RESTART MISSION?");

    setText(
        DOM.modalDescription,
        "Your current progress will be lost. Are you sure you want to start again?",
    );

    setText(DOM.confirmModalButton, "RESTART");

    setHidden(DOM.confirmModal, false);

    DOM.cancelModal.focus();
}

function closeModal() {
    setHidden(DOM.confirmModal, true);

    APP.modalAction = null;
}

function confirmModalAction() {
    if (typeof APP.modalAction !== "function") {
        closeModal();
        return;
    }

    const action = APP.modalAction;

    closeModal();

    action();
}

/* =========================================
   26. RESTART MISSION
========================================= */

function restartMission() {
    APP.finished = false;

    APP.currentResults = null;

    // Reset quiz
    APP.quiz.restart();

    // Reset timer
    APP.timer.reset();

    APP.timer.start();

    // Hide results
    setHidden(DOM.resultsScreen, true);

    setHidden(DOM.workspace, false);

    // Render first question
    renderQuestion();

    renderProgress();

    renderQuestionMap();

    renderScore();

    renderBestScore();

    // Return to top of workspace
    DOM.workspace.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });

    playSound("click");
}

/* =========================================
   27. MOBILE NAVIGATION
========================================= */

function openMobileNavigation() {
    DOM.leftSidebar.classList.add("is-open");

    DOM.mobileOverlay.classList.add("is-visible");

    setHidden(DOM.mobileOverlay, false);

    DOM.menuToggle.setAttribute("aria-expanded", "true");

    DOM.menuToggle.setAttribute("aria-label", "Close menu");

    document.body.classList.add("mobile-menu-open");

    const icon = DOM.menuToggle.querySelector("i");

    if (icon) {
        icon.className = "fa-solid fa-xmark";
    }
}

function closeMobileNavigation() {
    DOM.leftSidebar.classList.remove("is-open");

    DOM.rightSidebar.classList.remove("is-open");

    DOM.mobileOverlay.classList.remove("is-visible");

    DOM.menuToggle.setAttribute("aria-expanded", "false");

    DOM.menuToggle.setAttribute("aria-label", "Open menu");

    document.body.classList.remove("mobile-menu-open");

    const icon = DOM.menuToggle.querySelector("i");

    if (icon) {
        icon.className = "fa-solid fa-bars";
    }

    setHidden(DOM.mobileOverlay, true);
}

function toggleMobileNavigation() {
    const isOpen = DOM.leftSidebar.classList.contains("is-open");

    if (isOpen) {
        closeMobileNavigation();
    } else {
        openMobileNavigation();
    }
}

/* =========================================
   28. SOUND TOGGLE
========================================= */

function toggleSound() {
    APP.soundEnabled = !APP.soundEnabled;

    DOM.soundToggle.setAttribute("aria-pressed", String(APP.soundEnabled));

    DOM.soundToggle.setAttribute(
        "aria-label",
        APP.soundEnabled ? "Mute sound" : "Enable sound",
    );

    const icon = DOM.soundToggle.querySelector("i");

    if (icon) {
        icon.className = APP.soundEnabled
            ? "fa-solid fa-volume-high"
            : "fa-solid fa-volume-xmark";
    }

    if (APP.soundEnabled) {
        playSound("click");
    }
}

/* =========================================
   29. EVENT LISTENERS
========================================= */

function bindEvents() {
    // Answers
    DOM.answersList.addEventListener("click", handleAnswerSelection);

    // Submit answer
    DOM.checkButton.addEventListener("click", handleCheckAnswer);

    // Question navigation
    DOM.previousButton.addEventListener("click", handlePrevious);

    DOM.nextButton.addEventListener("click", handleNext);

    // Question map
    DOM.questionMap.addEventListener("click", handleQuestionMap);

    // Restart
    document
        .getElementById("resetButton")
        .addEventListener("click", openRestartModal);

    DOM.retryButton.addEventListener("click", restartMission);

    // Results review
    DOM.reviewButton.addEventListener("click", handleReview);

    // Modal
    DOM.cancelModal.addEventListener("click", closeModal);

    DOM.confirmModalButton.addEventListener("click", confirmModalAction);

    DOM.confirmModal.addEventListener("click", (event) => {
        if (event.target.classList.contains("modal__backdrop")) {
            closeModal();
        }
    });

    // Mobile navigation
    DOM.menuToggle.addEventListener("click", toggleMobileNavigation);

    DOM.mobileOverlay.addEventListener("click", closeMobileNavigation);

    // Sound
    DOM.soundToggle.addEventListener("click", toggleSound);

    // Keyboard shortcuts
    document.addEventListener("keydown", handleKeyboard);

    // Close mobile navigation on resize
    window.addEventListener("resize", () => {
        if (window.innerWidth > 1100) {
            closeMobileNavigation();
        }
    });
}

/* =========================================
   30. KEYBOARD CONTROLS
========================================= */

function handleKeyboard(event) {
    if (event.key === "Escape") {
        if (!DOM.confirmModal.hidden) {
            closeModal();
        }

        closeMobileNavigation();

        return;
    }

    if (APP.finished || !DOM.confirmModal.hidden) {
        return;
    }

    // Ignore shortcuts when typing in controls
    const tag = event.target.tagName;

    if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        event.target.isContentEditable
    ) {
        return;
    }

    if (event.key === "Enter") {
        event.preventDefault();

        const question = APP.quiz.getQuestionState();

        if (!question) {
            return;
        }

        if (question.submitted) {
            handleNext();
        } else {
            handleCheckAnswer();
        }
    }

    if (event.key === "ArrowLeft") {
        handlePrevious();
    }

    if (event.key === "ArrowRight") {
        const question = APP.quiz.getQuestionState();

        if (question?.submitted) {
            handleNext();
        }
    }
}

/* =========================================
   31. TOPBAR SCROLL EFFECT
========================================= */

function initializeScrollEffect() {
    window.addEventListener(
        "scroll",
        () => {
            DOM.topbar.classList.toggle("is-scrolled", window.scrollY > 20);
        },
        {
            passive: true,
        },
    );
}

/* =========================================
   32. INITIALIZE APPLICATION
========================================= */

function initializeApp() {
    // Verify required modules
    if (!QUESTIONS.length) {
        console.error("[Frontier] No questions available.");

        return;
    }

    console.log(`[Frontier] Initializing ${QUIZ_CONFIG.title}...`);

    // Initialize event listeners
    bindEvents();

    // Initialize visual behavior
    initializeScrollEffect();

    // Initialize quiz and timer
    initializeQuiz();

    console.log("[Frontier] Application ready.");
}

/* =========================================
   33. START APPLICATION
========================================= */

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeApp, {
        once: true,
    });
} else {
    initializeApp();
}
