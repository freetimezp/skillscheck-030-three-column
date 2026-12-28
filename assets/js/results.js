/* =========================================
   SKILL CHECK 030 — THREE-COLUMN LAYOUT
   PART 07 — RESULTS ENGINE
========================================= */

import { QUESTIONS, QUIZ_CONFIG } from "./questions.js";

/* =========================================
   01. CONFIGURATION
========================================= */

const CONFIG = {
    pointsPerQuestion: QUIZ_CONFIG.pointsPerQuestion || 1,

    grades: [
        {
            min: 95,
            label: "Frontier Legend",
            rank: "S",
            message: "Outstanding! You have mastered three-column layouts.",
            icon: "fa-crown",
        },
        {
            min: 85,
            label: "Expert Builder",
            rank: "A",
            message: "Excellent work! Your CSS Grid knowledge is strong.",
            icon: "fa-award",
        },
        {
            min: 70,
            label: "Skilled Pioneer",
            rank: "B",
            message: "Good work! You understand most layout concepts.",
            icon: "fa-star",
        },
        {
            min: 55,
            label: "Rising Explorer",
            rank: "C",
            message:
                "You're making progress. A little more practice will help.",
            icon: "fa-compass",
        },
        {
            min: 40,
            label: "New Settler",
            rank: "D",
            message: "Keep learning. Review the explanations and try again.",
            icon: "fa-hat-cowboy",
        },
        {
            min: 0,
            label: "Trail Beginner",
            rank: "E",
            message: "Every expert starts somewhere. Keep practicing!",
            icon: "fa-seedling",
        },
    ],
};

/* =========================================
   02. HELPERS
========================================= */

function getPercentage(score, total) {
    if (total <= 0) {
        return 0;
    }

    return Math.round((score / total) * 100);
}

function getGrade(percentage) {
    return (
        CONFIG.grades.find((grade) => percentage >= grade.min) ||
        CONFIG.grades[CONFIG.grades.length - 1]
    );
}

function round(value, decimals = 1) {
    const factor = Math.pow(10, decimals);

    return Math.round(value * factor) / factor;
}

function formatDuration(seconds = 0) {
    const safeSeconds = Math.max(0, Math.floor(Number(seconds) || 0));

    const minutes = Math.floor(safeSeconds / 60);
    const remainingSeconds = safeSeconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

/* =========================================
   03. ANSWER LOOKUP
========================================= */

function getAnswerTexts(question, answerIds = []) {
    return answerIds.map((id) => {
        const answer = question.answers.find((item) => item.id === id);

        return answer?.text || "Unknown answer";
    });
}

/* =========================================
   04. CATEGORY ANALYSIS
========================================= */

function analyzeCategories(reviewData) {
    const categories = {};

    reviewData.forEach((item) => {
        const category = item.category || "General";

        if (!categories[category]) {
            categories[category] = {
                name: category,
                total: 0,
                correct: 0,
                incorrect: 0,
                unanswered: 0,
                percentage: 0,
            };
        }

        const data = categories[category];

        data.total++;

        if (!item.submitted) {
            data.unanswered++;
        } else if (item.correct) {
            data.correct++;
        } else {
            data.incorrect++;
        }
    });

    return Object.values(categories)
        .map((category) => {
            const percentage = getPercentage(category.correct, category.total);

            return {
                ...category,
                percentage,
                status: getPerformanceStatus(percentage),
            };
        })
        .sort((a, b) => a.percentage - b.percentage);
}

/* =========================================
   05. DIFFICULTY ANALYSIS
========================================= */

function analyzeDifficulty(reviewData) {
    const difficultyGroups = {
        easy: {
            name: "Easy",
            total: 0,
            correct: 0,
            incorrect: 0,
        },

        medium: {
            name: "Medium",
            total: 0,
            correct: 0,
            incorrect: 0,
        },

        hard: {
            name: "Hard",
            total: 0,
            correct: 0,
            incorrect: 0,
        },
    };

    reviewData.forEach((item) => {
        const question = QUESTIONS.find(
            (question) => question.id === item.questionId,
        );

        const difficulty = question?.difficulty?.toLowerCase();

        const group = difficultyGroups[difficulty];

        if (!group) {
            return;
        }

        group.total++;

        if (item.submitted && item.correct) {
            group.correct++;
        } else if (item.submitted) {
            group.incorrect++;
        }
    });

    return Object.values(difficultyGroups).map((group) => ({
        ...group,

        percentage: getPercentage(group.correct, group.total),
    }));
}

/* =========================================
   06. PERFORMANCE STATUS
========================================= */

function getPerformanceStatus(percentage) {
    if (percentage >= 85) {
        return {
            label: "Excellent",
            level: "excellent",
            icon: "fa-circle-check",
        };
    }

    if (percentage >= 70) {
        return {
            label: "Good",
            level: "good",
            icon: "fa-thumbs-up",
        };
    }

    if (percentage >= 50) {
        return {
            label: "Needs practice",
            level: "average",
            icon: "fa-book-open",
        };
    }

    return {
        label: "Needs improvement",
        level: "weak",
        icon: "fa-arrow-trend-up",
    };
}

/* =========================================
   07. ANSWER REVIEW
========================================= */

function buildAnswerReview(reviewData) {
    return reviewData
        .map((item, index) => {
            const question = QUESTIONS.find(
                (question) => question.id === item.questionId,
            );

            if (!question) {
                return null;
            }

            const selectedAnswers = item.selectedAnswers || [];
            const correctAnswers = item.correctAnswers || [];

            return {
                number: index + 1,

                questionId: item.questionId,

                title: question.title,
                description: question.description,

                type: question.type,
                category: question.category,
                difficulty: question.difficulty,

                submitted: item.submitted,

                correct: item.correct,

                status: !item.submitted
                    ? "unanswered"
                    : item.correct
                      ? "correct"
                      : "incorrect",

                selectedAnswers,

                correctAnswers,

                selectedTexts: getAnswerTexts(question, selectedAnswers),

                correctTexts: getAnswerTexts(question, correctAnswers),

                explanation: question.explanation,

                answers: question.answers.map((answer) => ({
                    id: answer.id,
                    text: answer.text,

                    selected: selectedAnswers.includes(answer.id),

                    correct: correctAnswers.includes(answer.id),
                })),
            };
        })
        .filter(Boolean);
}

/* =========================================
   08. IMPROVEMENT RECOMMENDATIONS
========================================= */

function createRecommendations(categories, percentage) {
    const recommendations = [];

    // Overall performance
    if (percentage >= 85) {
        recommendations.push({
            type: "success",
            title: "Excellent mastery",
            message: "You're ready to explore more advanced CSS Grid layouts.",
        });
    } else if (percentage >= 60) {
        recommendations.push({
            type: "info",
            title: "Keep building",
            message:
                "Review your incorrect answers and strengthen weaker topics.",
        });
    } else {
        recommendations.push({
            type: "warning",
            title: "Review the foundations",
            message:
                "Revisit the lesson and practice building simple grid layouts.",
        });
    }

    // Weakest categories
    const weakCategories = categories
        .filter((category) => category.total > 0)
        .filter((category) => category.percentage < 70)
        .slice(0, 3);

    weakCategories.forEach((category) => {
        recommendations.push({
            type: "practice",
            title: `Practice: ${category.name}`,

            message: `You scored ${category.percentage}% in this topic. Review its explanations and try again.`,

            category: category.name,
        });
    });

    if (weakCategories.length === 0) {
        recommendations.push({
            type: "success",
            title: "Balanced performance",
            message: "You performed consistently across all tested categories.",
        });
    }

    return recommendations;
}

/* =========================================
   09. MAIN RESULTS BUILDER
========================================= */

export function buildResults(quizResults, options = {}) {
    if (!quizResults || typeof quizResults !== "object") {
        throw new Error("Invalid quiz results.");
    }

    const reviewData = Array.isArray(quizResults.questions)
        ? quizResults.questions
        : [];

    const total = Number(quizResults.total) || reviewData.length;

    const score = Number(quizResults.score) || 0;

    const maxScore =
        Number(quizResults.maxScore) || total * CONFIG.pointsPerQuestion;

    const percentage = getPercentage(score, maxScore);

    const correctCount = reviewData.filter(
        (item) => item.submitted && item.correct,
    ).length;

    const incorrectCount = reviewData.filter(
        (item) => item.submitted && !item.correct,
    ).length;

    const unansweredCount = reviewData.filter((item) => !item.submitted).length;

    const answeredCount = correctCount + incorrectCount;

    const grade = getGrade(percentage);

    const categories = analyzeCategories(reviewData);

    const difficulty = analyzeDifficulty(reviewData);

    const answerReview = buildAnswerReview(reviewData);

    const recommendations = createRecommendations(categories, percentage);

    const duration = Math.max(
        0,
        Number(options.duration ?? quizResults.duration) || 0,
    );

    return {
        /* ================================
           OVERALL PERFORMANCE
        ================================ */

        testId: QUIZ_CONFIG.testId,

        title: QUIZ_CONFIG.title,

        score,
        maxScore,

        total,

        percentage,

        grade,

        completed: Boolean(quizResults.completed),

        /* ================================
           ANSWER STATISTICS
        ================================ */

        statistics: {
            correct: correctCount,
            incorrect: incorrectCount,
            unanswered: unansweredCount,
            answered: answeredCount,

            accuracy: getPercentage(correctCount, answeredCount),
        },

        /* ================================
           TIME STATISTICS
        ================================ */

        time: {
            seconds: duration,
            formatted: formatDuration(duration),
        },

        /* ================================
           CATEGORY PERFORMANCE
        ================================ */

        categories,

        weakestCategory:
            categories
                .filter((category) => category.total > 0)
                .sort((a, b) => a.percentage - b.percentage)[0] || null,

        strongestCategory:
            [...categories]
                .filter((category) => category.total > 0)
                .sort((a, b) => b.percentage - a.percentage)[0] || null,

        /* ================================
           DIFFICULTY PERFORMANCE
        ================================ */

        difficulty,

        /* ================================
           ANSWER REVIEW
        ================================ */

        answerReview,

        /* ================================
           RECOMMENDATIONS
        ================================ */

        recommendations,

        /* ================================
           PERFORMANCE STATUS
        ================================ */

        status: getPerformanceStatus(percentage),
    };
}

/* =========================================
   10. EXPORT HELPERS
========================================= */

export {
    getGrade,
    getPerformanceStatus,
    formatDuration,
    analyzeCategories,
    analyzeDifficulty,
};

/* =========================================
   11. DEFAULT EXPORT
========================================= */

export default buildResults;
