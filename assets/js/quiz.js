/* =========================================
   SKILL CHECK 030 — THREE-COLUMN LAYOUT
   PART 05 — QUIZ ENGINE
========================================= */

import { QUESTIONS, QUIZ_CONFIG } from "./questions.js";
import { saveAttempt } from "./storage.js";

/* =========================================
   01. CONFIGURATION
========================================= */

const CONFIG = {
    totalQuestions: QUIZ_CONFIG.totalQuestions || QUESTIONS.length,
    pointsPerQuestion: QUIZ_CONFIG.pointsPerQuestion || 1,
    shuffleQuestions: QUIZ_CONFIG.shuffleQuestions ?? true,
    shuffleAnswers: QUIZ_CONFIG.shuffleAnswers ?? true,
    allowMultipleAnswers: QUIZ_CONFIG.allowMultipleAnswers ?? true,
    exactMatchScoring: QUIZ_CONFIG.exactMatchScoring ?? true,
};

/* =========================================
   02. SHUFFLE UTILITY
========================================= */

function shuffleArray(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

/* =========================================
   03. PREPARE QUESTIONS
========================================= */

function prepareQuestions() {
    let questions = [...QUESTIONS];

    // Shuffle question order
    if (CONFIG.shuffleQuestions) {
        questions = shuffleArray(questions);
    }

    // Limit question count
    questions = questions.slice(0, CONFIG.totalQuestions);

    // Shuffle answer options independently
    return questions.map((question) => {
        const answers = CONFIG.shuffleAnswers
            ? shuffleArray(question.answers)
            : [...question.answers];

        return {
            ...question,
            answers,
        };
    });
}

/* =========================================
   04. CREATE INITIAL STATE
========================================= */

function createInitialState() {
    return {
        questions: prepareQuestions(),

        currentIndex: 0,

        selectedAnswers: {},
        submittedAnswers: {},

        score: 0,

        startedAt: Date.now(),
        finishedAt: null,

        completed: false,
    };
}

/* =========================================
   05. QUIZ ENGINE
========================================= */

export function createQuiz() {
    let state = createInitialState();

    /* =====================================
       05.1 GET CURRENT QUESTION
    ===================================== */

    function getCurrentQuestion() {
        return state.questions[state.currentIndex] || null;
    }

    /* =====================================
       05.2 GET QUESTION BY INDEX
    ===================================== */

    function getQuestion(index) {
        if (
            !Number.isInteger(index) ||
            index < 0 ||
            index >= state.questions.length
        ) {
            return null;
        }

        return state.questions[index];
    }

    /* =====================================
       05.3 GET SELECTED ANSWERS
    ===================================== */

    function getSelectedAnswers(questionId) {
        return [...(state.selectedAnswers[questionId] || [])];
    }

    /* =====================================
       05.4 SELECT ANSWER
    ===================================== */

    function selectAnswer(answerId) {
        if (state.completed) {
            return false;
        }

        const question = getCurrentQuestion();

        if (!question) {
            return false;
        }

        const questionId = question.id;

        // Prevent changing submitted answers
        if (state.submittedAnswers[questionId]) {
            return false;
        }

        // Validate answer ID
        const answerExists = question.answers.some(
            (answer) => answer.id === answerId,
        );

        if (!answerExists) {
            return false;
        }

        const currentSelected = getSelectedAnswers(questionId);

        if (question.type === "multiple") {
            if (!CONFIG.allowMultipleAnswers) {
                return false;
            }

            const alreadySelected = currentSelected.includes(answerId);

            state.selectedAnswers[questionId] = alreadySelected
                ? currentSelected.filter((id) => id !== answerId)
                : [...currentSelected, answerId];
        } else {
            // Single-choice question
            state.selectedAnswers[questionId] = [answerId];
        }

        return true;
    }

    /* =====================================
       05.5 CHECK ANSWER
    ===================================== */

    function checkAnswer(question) {
        const selected = getSelectedAnswers(question.id);

        const correct = [...question.correctAnswers];

        if (selected.length === 0) {
            return false;
        }

        if (CONFIG.exactMatchScoring) {
            if (selected.length !== correct.length) {
                return false;
            }

            return correct.every((id) => selected.includes(id));
        }

        // Alternative: partial matching
        return selected.some((id) => correct.includes(id));
    }

    /* =====================================
       05.6 SUBMIT ANSWER
    ===================================== */

    function submitAnswer() {
        if (state.completed) {
            return {
                success: false,
                reason: "quiz-completed",
            };
        }

        const question = getCurrentQuestion();

        if (!question) {
            return {
                success: false,
                reason: "question-not-found",
            };
        }

        const questionId = question.id;

        // Already submitted
        if (state.submittedAnswers[questionId]) {
            return {
                success: false,
                reason: "already-submitted",
            };
        }

        const selected = getSelectedAnswers(questionId);

        // Require at least one answer
        if (selected.length === 0) {
            return {
                success: false,
                reason: "no-answer",
            };
        }

        const correct = checkAnswer(question);

        const result = {
            questionId,
            selectedAnswers: selected,
            correctAnswers: [...question.correctAnswers],
            correct,
            points: correct ? CONFIG.pointsPerQuestion : 0,
        };

        // Store submission
        state.submittedAnswers[questionId] = result;

        // Update score
        if (correct) {
            state.score += CONFIG.pointsPerQuestion;
        }

        return {
            success: true,
            ...result,
        };
    }

    /* =====================================
       05.7 NEXT QUESTION
    ===================================== */

    function nextQuestion() {
        if (state.completed) {
            return false;
        }

        const question = getCurrentQuestion();

        if (!question) {
            return false;
        }

        // Must submit before moving forward
        if (!state.submittedAnswers[question.id]) {
            return false;
        }

        if (state.currentIndex >= state.questions.length - 1) {
            return finishQuiz();
        }

        state.currentIndex++;

        return true;
    }

    /* =====================================
       05.8 PREVIOUS QUESTION
    ===================================== */

    function previousQuestion() {
        if (state.completed) {
            return false;
        }

        if (state.currentIndex <= 0) {
            return false;
        }

        state.currentIndex--;

        return true;
    }

    /* =====================================
       05.9 JUMP TO QUESTION
    ===================================== */

    function jumpToQuestion(index) {
        if (state.completed) {
            return false;
        }

        if (
            !Number.isInteger(index) ||
            index < 0 ||
            index >= state.questions.length
        ) {
            return false;
        }

        state.currentIndex = index;

        return true;
    }

    /* =====================================
       05.10 FINISH QUIZ
    ===================================== */

    function finishQuiz() {
        if (state.completed) {
            return getResults();
        }

        const allSubmitted = state.questions.every((question) =>
            Boolean(state.submittedAnswers[question.id]),
        );

        if (!allSubmitted) {
            return false;
        }

        state.completed = true;
        state.finishedAt = Date.now();

        const results = getResults();

        // Save results to shared roadmap storage
        const saved = saveAttempt(
            results.score,
            results.total,
            results.percentage,
            results.duration,
        );

        results.saved = saved.success;
        results.saveError = saved.error || null;

        return results;
    }

    /* =====================================
       05.11 GET RESULTS
    ===================================== */

    function getResults() {
        const total = state.questions.length;

        const maxScore = total * CONFIG.pointsPerQuestion;

        const percentage =
            maxScore > 0 ? Math.round((state.score / maxScore) * 100) : 0;

        const duration = Math.max(
            0,
            Math.floor(
                ((state.finishedAt || Date.now()) - state.startedAt) / 1000,
            ),
        );

        const correctCount = Object.values(state.submittedAnswers).filter(
            (result) => result.correct,
        ).length;

        const answeredCount = Object.keys(state.submittedAnswers).length;

        return {
            score: state.score,
            maxScore,
            total,
            percentage,

            correctCount,
            incorrectCount: answeredCount - correctCount,
            unansweredCount: total - answeredCount,

            answeredCount,
            duration,

            questions: getReviewData(),

            completed: state.completed,
        };
    }

    /* =====================================
       05.12 REVIEW DATA
    ===================================== */

    function getReviewData() {
        return state.questions.map((question, index) => {
            const result = state.submittedAnswers[question.id] || null;

            return {
                index,
                questionId: question.id,
                title: question.title,

                type: question.type,
                category: question.category,

                selectedAnswers: getSelectedAnswers(question.id),

                correctAnswers: [...question.correctAnswers],

                correct: result?.correct ?? null,

                explanation: question.explanation,

                submitted: Boolean(result),
            };
        });
    }

    /* =====================================
       05.13 QUESTION MAP
    ===================================== */

    function getQuestionMap() {
        return state.questions.map((question, index) => {
            const submitted = state.submittedAnswers[question.id];

            const selected = getSelectedAnswers(question.id);

            let status = "unanswered";

            if (submitted) {
                status = submitted.correct ? "correct" : "incorrect";
            } else if (selected.length > 0) {
                status = "selected";
            }

            return {
                index,
                questionId: question.id,
                number: index + 1,
                status,
                current: index === state.currentIndex,
            };
        });
    }

    /* =====================================
       05.14 GET PROGRESS
    ===================================== */

    function getProgress() {
        const total = state.questions.length;

        const answered = Object.keys(state.submittedAnswers).length;

        return {
            current: state.currentIndex + 1,
            total,

            answered,
            remaining: total - answered,

            percentage: total > 0 ? Math.round((answered / total) * 100) : 0,
        };
    }

    /* =====================================
       05.15 GET QUESTION STATE
    ===================================== */

    function getQuestionState() {
        const question = getCurrentQuestion();

        if (!question) {
            return null;
        }

        return {
            question,

            selectedAnswers: getSelectedAnswers(question.id),

            submitted: Boolean(state.submittedAnswers[question.id]),

            result: state.submittedAnswers[question.id] || null,

            index: state.currentIndex,

            progress: getProgress(),
        };
    }

    /* =====================================
       05.16 RESTART QUIZ
    ===================================== */

    function restart() {
        state = createInitialState();

        return getQuestionState();
    }

    /* =====================================
       05.17 GET COMPLETE STATE
    ===================================== */

    function getState() {
        return {
            currentIndex: state.currentIndex,

            score: state.score,

            completed: state.completed,

            startedAt: state.startedAt,
            finishedAt: state.finishedAt,

            progress: getProgress(),

            question: getQuestionState(),

            questionMap: getQuestionMap(),
        };
    }

    /* =====================================
       06. PUBLIC API
    ===================================== */

    return {
        // Question navigation
        getCurrentQuestion,
        getQuestion,
        getQuestionState,

        nextQuestion,
        previousQuestion,
        jumpToQuestion,

        // Answer handling
        selectAnswer,
        getSelectedAnswers,
        submitAnswer,

        // Progress and results
        getProgress,
        getQuestionMap,
        getReviewData,
        getResults,
        getState,

        // Quiz lifecycle
        finishQuiz,
        restart,
    };
}

/* =========================================
   07. DEFAULT EXPORT
========================================= */

export default createQuiz;
