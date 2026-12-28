/* =========================================================
   FRONTIER ACADEMY
   SKILLS CHECK 030
   THREE-COLUMN LAYOUT
   PART 03 — QUESTION DATABASE
========================================================= */

/* =========================================================
   01. QUIZ CONFIGURATION
========================================================= */

export const QUIZ_CONFIG = {
    testId: "030",

    title: "Three-column layout",

    subtitle: "Equal and unequal columns",

    totalQuestions: 20,

    pointsPerQuestion: 1,

    historyLimit: 20,

    shuffleQuestions: true,

    shuffleAnswers: true,

    allowMultipleAnswers: true,

    exactMatchScoring: true,
};

/* =========================================================
   02. QUESTION DATABASE
========================================================= */

export const QUESTIONS = [
    /* =====================================================
       QUESTION 01 — SINGLE ANSWER
       CSS GRID FUNDAMENTALS
    ====================================================== */

    {
        id: 1,

        type: "single",

        category: "CSS GRID FUNDAMENTALS",

        icon: "fa-solid fa-table-columns",

        difficulty: "beginner",

        title: "Which CSS property defines the number and width of columns in a CSS Grid layout?",

        description:
            "Imagine building a three-column dashboard. You need to define how much horizontal space each column receives.",

        visual: {
            type: "code",
            label: "CSS EXAMPLE",
            content: ` .dashboard {
    display: grid;
    /* Which property belongs here? */
}`,
        },

        answers: [
            {
                id: "a",
                text: "grid-template-columns",
            },

            {
                id: "b",
                text: "grid-template-rows",
            },

            {
                id: "c",
                text: "grid-column-gap",
            },

            {
                id: "d",
                text: "column-count",
            },
        ],

        correctAnswers: ["a"],

        explanation:
            "grid-template-columns defines the columns of a CSS Grid container, including their number, width, and sizing behavior.",
    },

    /* =====================================================
       QUESTION 02 — SINGLE ANSWER
       EQUAL COLUMNS
    ====================================================== */

    {
        id: 2,

        type: "single",

        category: "EQUAL COLUMNS",

        icon: "fa-solid fa-equals",

        difficulty: "beginner",

        title: "How can you create three equal-width columns using CSS Grid?",

        description:
            "The three columns should share the available horizontal space equally.",

        visual: {
            type: "code",
            label: "LAYOUT TARGET",
            content: `┌──────────┬──────────┬──────────┐
│ COLUMN 1 │ COLUMN 2 │ COLUMN 3 │
└──────────┴──────────┴──────────┘`,
        },

        answers: [
            {
                id: "a",
                text: "grid-template-columns: 1fr 1fr 1fr;",
            },

            {
                id: "b",
                text: "grid-template-columns: 100px 200px 300px;",
            },

            {
                id: "c",
                text: "grid-template-columns: 1fr 2fr 3fr;",
            },

            {
                id: "d",
                text: "grid-template-columns: 300px;",
            },
        ],

        correctAnswers: ["a"],

        explanation:
            "Three 1fr values divide the available Grid space into three equal flexible tracks, assuming no other constraints affect their minimum sizing.",
    },

    /* =====================================================
       QUESTION 03 — MULTIPLE ANSWERS
       FRACTIONAL UNITS
    ====================================================== */

    {
        id: 3,

        type: "multiple",

        category: "FRACTIONAL UNITS",

        icon: "fa-solid fa-divide",

        difficulty: "intermediate",

        title: "Which statements about the CSS fr unit are correct?",

        description:
            "Select ALL correct statements. Think about how Grid distributes available space.",

        visual: {
            type: "code",
            label: "GRID DEFINITION",
            content: `grid-template-columns: 1fr 2fr 1fr;`,
        },

        answers: [
            {
                id: "a",
                text: "The second column receives twice the flexible share of the first column.",
            },

            {
                id: "b",
                text: "The fr unit represents a fraction of available Grid space.",
            },

            {
                id: "c",
                text: "The fr unit always represents a fixed pixel value.",
            },

            {
                id: "d",
                text: "Three columns with 1fr each have equal flexible shares.",
            },
        ],

        correctAnswers: ["a", "b", "d"],

        explanation:
            "The fr unit distributes available Grid space proportionally. In a 1fr 2fr 1fr layout, the flexible shares are proportional to 1:2:1. Actual track sizes can also be influenced by gaps, minimum sizes, and intrinsic sizing constraints.",
    },

    /* =====================================================
       QUESTION 04 — SINGLE ANSWER
       UNEQUAL COLUMNS
    ====================================================== */

    {
        id: 4,

        type: "single",

        category: "UNEQUAL COLUMNS",

        icon: "fa-solid fa-arrows-left-right",

        difficulty: "beginner",

        title: "Which Grid definition creates a wide main content column and two narrower side columns?",

        description:
            "Your main content needs twice as much flexible space as each sidebar.",

        visual: {
            type: "code",
            label: "DESIRED PROPORTIONS",
            content: `SIDEBAR       MAIN CONTENT       SIDEBAR
  1fr              2fr              1fr`,
        },

        answers: [
            {
                id: "a",
                text: "grid-template-columns: 1fr 2fr 1fr;",
            },

            {
                id: "b",
                text: "grid-template-columns: 1fr 1fr 1fr;",
            },

            {
                id: "c",
                text: "grid-template-columns: 2fr 1fr 2fr;",
            },

            {
                id: "d",
                text: "grid-template-columns: 1fr 1fr;",
            },
        ],

        correctAnswers: ["a"],

        explanation:
            "The 1fr 2fr 1fr configuration creates a proportional layout where the central column gets twice the flexible share of either sidebar.",
    },

    /* =====================================================
       QUESTION 05 — SINGLE ANSWER
       REPEAT FUNCTION
    ====================================================== */

    {
        id: 5,

        type: "single",

        category: "CSS GRID FUNCTIONS",

        icon: "fa-solid fa-repeat",

        difficulty: "beginner",

        title: "What does the repeat() function do in CSS Grid?",

        description:
            "You want to avoid writing the same column definition multiple times.",

        visual: {
            type: "code",
            label: "CSS EXAMPLE",
            content: `grid-template-columns: repeat(3, 1fr);`,
        },

        answers: [
            {
                id: "a",
                text: "Repeats a track definition a specified number of times.",
            },

            {
                id: "b",
                text: "Repeats an HTML element three times.",
            },

            {
                id: "c",
                text: "Creates three separate Grid containers.",
            },

            {
                id: "d",
                text: "Repeats an animation three times.",
            },
        ],

        correctAnswers: ["a"],

        explanation:
            "repeat(3, 1fr) is shorthand for 1fr 1fr 1fr. It repeats the specified track definition three times.",
    },

    /* =====================================================
       QUESTION 06 — MULTIPLE ANSWERS
       MINMAX FUNCTION
    ====================================================== */

    {
        id: 6,

        type: "multiple",

        category: "MINMAX FUNCTION",

        icon: "fa-solid fa-arrows-up-down-left-right",

        difficulty: "intermediate",

        title: "What can minmax() help you achieve in a Grid layout?",

        description:
            "Select every correct statement about flexible track sizing.",

        visual: {
            type: "code",
            label: "CSS EXAMPLE",
            content: `grid-template-columns:
    minmax(180px, 1fr)
    2fr
    minmax(180px, 1fr);`,
        },

        answers: [
            {
                id: "a",
                text: "Define a minimum and maximum size for a Grid track.",
            },

            {
                id: "b",
                text: "Allow a track to grow within its defined sizing range.",
            },

            {
                id: "c",
                text: "Automatically generate additional HTML columns.",
            },

            {
                id: "d",
                text: "Combine minimum sizing with flexible sizing such as 1fr.",
            },
        ],

        correctAnswers: ["a", "b", "d"],

        explanation:
            "minmax() defines a minimum and maximum sizing function for a Grid track. It can combine a fixed minimum with a flexible maximum such as 1fr.",
    },

    /* =====================================================
       QUESTION 07 — SINGLE ANSWER
       GRID GAP
    ====================================================== */

    {
        id: 7,

        type: "single",

        category: "GRID SPACING",

        icon: "fa-solid fa-grip",

        difficulty: "beginner",

        title: "Which CSS property creates spacing between Grid columns and rows?",

        description:
            "Your three-column layout needs consistent spacing without adding margins to every individual item.",

        visual: {
            type: "code",
            label: "CSS EXAMPLE",
            content: `.dashboard {
    display: grid;
    gap: 24px;
}`,
        },

        answers: [
            {
                id: "a",
                text: "gap",
            },

            {
                id: "b",
                text: "padding",
            },

            {
                id: "c",
                text: "outline",
            },

            {
                id: "d",
                text: "z-index",
            },
        ],

        correctAnswers: ["a"],

        explanation:
            "The gap property controls the spacing between Grid rows and columns. You can also use row-gap and column-gap independently.",
    },

    /* =====================================================
       QUESTION 08 — SINGLE ANSWER
       FLEXBOX
    ====================================================== */

    {
        id: 8,

        type: "single",

        category: "FLEXBOX VS GRID",

        icon: "fa-solid fa-grip-horizontal",

        difficulty: "intermediate",

        title: "Which CSS layout system is primarily designed for arranging items along one main axis?",

        description:
            "You need to distribute navigation links horizontally in a flexible row.",

        visual: {
            type: "code",
            label: "CSS EXAMPLE",
            content: `.navigation {
    display: flex;
    justify-content: space-between;
}`,
        },

        answers: [
            {
                id: "a",
                text: "Flexbox",
            },

            {
                id: "b",
                text: "CSS Grid",
            },

            {
                id: "c",
                text: "CSS Columns",
            },

            {
                id: "d",
                text: "Position: absolute",
            },
        ],

        correctAnswers: ["a"],

        explanation:
            "Flexbox is primarily a one-dimensional layout system. It arranges items along a main axis, while Grid is designed for two-dimensional row and column layouts.",
    },

    /* =====================================================
       QUESTION 09 — MULTIPLE ANSWERS
       RESPONSIVE GRID
    ====================================================== */

    {
        id: 9,

        type: "multiple",

        category: "RESPONSIVE DESIGN",

        icon: "fa-solid fa-mobile-screen",

        difficulty: "intermediate",

        title: "Which techniques can help make a three-column layout responsive?",

        description:
            "A desktop layout should adapt to tablets and smaller mobile screens. Select all suitable techniques.",

        visual: {
            type: "code",
            label: "RESPONSIVE TARGET",
            content: `DESKTOP:  [ 1 ][ 2 ][ 3 ]

TABLET:   [ 1 ][ 2 ]

MOBILE:   [ 1 ]
          [ 2 ]
          [ 3 ]`,
        },

        answers: [
            {
                id: "a",
                text: "Use media queries to change the column structure.",
            },

            {
                id: "b",
                text: "Use minmax() and flexible Grid tracks where appropriate.",
            },

            {
                id: "c",
                text: "Keep every column permanently fixed at 500px.",
            },

            {
                id: "d",
                text: "Use repeat() with auto-fit or auto-fill for suitable responsive grids.",
            },
        ],

        correctAnswers: ["a", "b", "d"],

        explanation:
            "Responsive Grid layouts can use media queries, flexible tracks, minmax(), auto-fit, and auto-fill. The right technique depends on the layout requirements.",
    },

    /* =====================================================
       QUESTION 10 — SINGLE ANSWER
       MEDIA QUERIES
    ====================================================== */

    {
        id: 10,

        type: "single",

        category: "BREAKPOINTS",

        icon: "fa-solid fa-display",

        difficulty: "beginner",

        title: "Which CSS feature allows you to change a three-column layout into one column on smaller screens?",

        description:
            "You want all three columns to stack vertically when the viewport becomes narrow.",

        visual: {
            type: "code",
            label: "CSS EXAMPLE",
            content: `@media (max-width: 600px) {
    .dashboard {
        grid-template-columns: 1fr;
    }
}`,
        },

        answers: [
            {
                id: "a",
                text: "@media",
            },

            {
                id: "b",
                text: "@keyframes",
            },

            {
                id: "c",
                text: "@font-face",
            },

            {
                id: "d",
                text: "@import",
            },
        ],

        correctAnswers: ["a"],

        explanation:
            "Media queries allow CSS rules to apply conditionally based on viewport characteristics such as width.",
    },

    /* =====================================================
       QUESTION 11 — SINGLE ANSWER
       MIN-WIDTH
    ====================================================== */

    {
        id: 11,

        type: "single",

        category: "GRID OVERFLOW",

        icon: "fa-solid fa-expand",

        difficulty: "advanced",

        title: "Why is min-width: 0 often useful on a Grid child?",

        description:
            "A long heading or code block is forcing one of your dashboard columns wider than expected.",

        visual: {
            type: "code",
            label: "COMMON FIX",
            content: `.main-content {
    min-width: 0;
}`,
        },

        answers: [
            {
                id: "a",
                text: "It allows the Grid child to shrink below its automatic minimum size when necessary.",
            },

            {
                id: "b",
                text: "It forces the element to have exactly zero width.",
            },

            {
                id: "c",
                text: "It automatically hides all overflowing content.",
            },

            {
                id: "d",
                text: "It changes the element into a Flexbox container.",
            },
        ],

        correctAnswers: ["a"],

        explanation:
            "Grid items can have an automatic minimum size influenced by their content. min-width: 0 allows an item to shrink below that automatic minimum, helping prevent unwanted horizontal overflow.",
    },

    /* =====================================================
       QUESTION 12 — MULTIPLE ANSWERS
       GRID VS FLEXBOX
    ====================================================== */

    {
        id: 12,

        type: "multiple",

        category: "LAYOUT COMPARISON",

        icon: "fa-solid fa-code-compare",

        difficulty: "intermediate",

        title: "Which statements correctly compare CSS Grid and Flexbox?",

        description:
            "Both systems are useful, but they solve different layout problems. Select all correct statements.",

        visual: {
            type: "code",
            label: "LAYOUT SYSTEMS",
            content: `GRID     → Rows + Columns

FLEXBOX  → Main axis + Cross axis`,
        },

        answers: [
            {
                id: "a",
                text: "CSS Grid is designed for two-dimensional layouts.",
            },

            {
                id: "b",
                text: "Flexbox is primarily designed for one-dimensional layouts.",
            },

            {
                id: "c",
                text: "Flexbox cannot wrap items onto multiple lines.",
            },

            {
                id: "d",
                text: "Grid and Flexbox can be combined in the same interface.",
            },
        ],

        correctAnswers: ["a", "b", "d"],

        explanation:
            "Grid manages rows and columns together, while Flexbox primarily manages one axis at a time. They work very well together in complex interfaces.",
    },

    /* =====================================================
       QUESTION 13 — SINGLE ANSWER
       FIXED AND FLEXIBLE TRACKS
    ====================================================== */

    {
        id: 13,

        type: "single",

        category: "COLUMN PROPORTIONS",

        icon: "fa-solid fa-ruler-horizontal",

        difficulty: "intermediate",

        title: "What does grid-template-columns: 250px 1fr 250px create?",

        description: "Analyze the following three-column dashboard definition.",

        visual: {
            type: "code",
            label: "CSS EXAMPLE",
            content: `grid-template-columns:
    250px 1fr 250px;`,
        },

        answers: [
            {
                id: "a",
                text: "Two fixed 250px sidebars and a flexible central column.",
            },

            {
                id: "b",
                text: "Three equally sized columns.",
            },

            {
                id: "c",
                text: "A central column fixed at 1 pixel.",
            },

            {
                id: "d",
                text: "Two flexible sidebars and a fixed central column.",
            },
        ],

        correctAnswers: ["a"],

        explanation:
            "The first and third tracks have fixed widths of 250px. The middle track receives the remaining available Grid space, subject to its sizing constraints.",
    },

    /* =====================================================
       QUESTION 14 — SINGLE ANSWER
       GRID TEMPLATE AREAS
    ====================================================== */

    {
        id: 14,

        type: "single",

        category: "GRID AREAS",

        icon: "fa-solid fa-border-all",

        difficulty: "intermediate",

        title: "Which CSS property lets you name and arrange layout regions using a visual string-based map?",

        description:
            "You want to organize a dashboard into named header, sidebar, content, and footer regions.",

        visual: {
            type: "code",
            label: "CSS EXAMPLE",
            content: `.layout {
    display: grid;

    grid-template-areas:
        "header header"
        "sidebar content"
        "footer footer";
}`,
        },

        answers: [
            {
                id: "a",
                text: "grid-template-areas",
            },

            {
                id: "b",
                text: "grid-auto-flow",
            },

            {
                id: "c",
                text: "grid-template-rows",
            },

            {
                id: "d",
                text: "align-content",
            },
        ],

        correctAnswers: ["a"],

        explanation:
            "grid-template-areas creates named Grid regions using strings. Individual children connect to those regions through the grid-area property.",
    },

    /* =====================================================
       QUESTION 15 — MULTIPLE ANSWERS
       GRID AUTO FIT
    ====================================================== */

    {
        id: 15,

        type: "multiple",

        category: "AUTO-FIT & AUTO-FILL",

        icon: "fa-solid fa-wand-magic-sparkles",

        difficulty: "advanced",

        title: "Which statements about auto-fit and auto-fill are correct?",

        description:
            "These keywords are useful when creating responsive layouts without defining every breakpoint manually.",

        visual: {
            type: "code",
            label: "CSS EXAMPLE",
            content: `grid-template-columns:
    repeat(
        auto-fit,
        minmax(200px, 1fr)
    );`,
        },

        answers: [
            {
                id: "a",
                text: "Both can be used inside repeat() to create a responsive number of Grid tracks.",
            },

            {
                id: "b",
                text: "minmax() can define a minimum track size and a flexible maximum.",
            },

            {
                id: "c",
                text: "auto-fit collapses empty repeated tracks, allowing occupied tracks to expand.",
            },

            {
                id: "d",
                text: "auto-fill always forces every track to contain an HTML element.",
            },
        ],

        correctAnswers: ["a", "b", "c"],

        explanation:
            "auto-fit and auto-fill determine how many repeated tracks fit. auto-fit collapses empty repeated tracks so occupied tracks can expand, while auto-fill preserves the empty track space.",
    },

    /* =====================================================
       QUESTION 16 — SINGLE ANSWER
       NESTED LAYOUTS
    ====================================================== */

    {
        id: 16,

        type: "single",

        category: "NESTED LAYOUTS",

        icon: "fa-solid fa-layer-group",

        difficulty: "intermediate",

        title: "Can a CSS Grid item also become its own Grid container?",

        description:
            "Your central dashboard column contains a separate three-card layout.",

        visual: {
            type: "code",
            label: "CSS EXAMPLE",
            content: `.dashboard {
    display: grid;
}

.main-content {
    display: grid;
}`,
        },

        answers: [
            {
                id: "a",
                text: "Yes. A Grid item can also use display: grid.",
            },

            {
                id: "b",
                text: "No. An element can only belong to one Grid container.",
            },

            {
                id: "c",
                text: "Only if the parent uses Flexbox.",
            },

            {
                id: "d",
                text: "Only with JavaScript.",
            },
        ],

        correctAnswers: ["a"],

        explanation:
            "An element can be a Grid item in its parent layout and simultaneously a Grid container for its own children. This is called nested Grid.",
    },

    /* =====================================================
       QUESTION 17 — MULTIPLE ANSWERS
       GRID ITEM PLACEMENT
    ====================================================== */

    {
        id: 17,

        type: "multiple",

        category: "GRID ITEM PLACEMENT",

        icon: "fa-solid fa-object-group",

        difficulty: "advanced",

        title: "Which properties can control where a Grid item is placed?",

        description:
            "You need to position a card across multiple columns or specify its exact Grid area.",

        visual: {
            type: "code",
            label: "CSS EXAMPLE",
            content: `.featured-card {
    grid-column: 1 / 3;
}`,
        },

        answers: [
            {
                id: "a",
                text: "grid-column",
            },

            {
                id: "b",
                text: "grid-row",
            },

            {
                id: "c",
                text: "grid-area",
            },

            {
                id: "d",
                text: "text-decoration",
            },
        ],

        correctAnswers: ["a", "b", "c"],

        explanation:
            "grid-column and grid-row control placement across Grid lines. grid-area can specify row and column placement or connect an item to a named Grid area.",
    },

    /* =====================================================
       QUESTION 18 — SINGLE ANSWER
       RESPONSIVE STACKING
    ====================================================== */

    {
        id: 18,

        type: "single",

        category: "MOBILE LAYOUT",

        icon: "fa-solid fa-mobile",

        difficulty: "beginner",

        title: "Which Grid definition stacks three columns vertically?",

        description:
            "Your mobile dashboard should display each section on its own row.",

        visual: {
            type: "code",
            label: "MOBILE LAYOUT",
            content: `┌──────────────┐
│   COLUMN 1   │
├──────────────┤
│   COLUMN 2   │
├──────────────┤
│   COLUMN 3   │
└──────────────┘`,
        },

        answers: [
            {
                id: "a",
                text: "grid-template-columns: 1fr;",
            },

            {
                id: "b",
                text: "grid-template-columns: 1fr 1fr 1fr;",
            },

            {
                id: "c",
                text: "grid-template-columns: 3fr;",
            },

            {
                id: "d",
                text: "grid-template-rows: 1fr;",
            },
        ],

        correctAnswers: ["a"],

        explanation:
            "One column track means the Grid items are placed vertically by default, creating a single-column layout.",
    },

    /* =====================================================
       QUESTION 19 — MULTIPLE ANSWERS
       SEMANTIC HTML & ACCESSIBILITY
    ====================================================== */

    {
        id: 19,

        type: "multiple",

        category: "SEMANTIC HTML",

        icon: "fa-solid fa-universal-access",

        difficulty: "intermediate",

        title: "Which practices help make a three-column dashboard more accessible?",

        description:
            "A good layout must be usable beyond its visual appearance. Select every suitable practice.",

        visual: {
            type: "code",
            label: "HTML STRUCTURE",
            content: `<main>
    <aside>Sidebar</aside>
    <section>Main content</section>
    <aside>Additional information</aside>
</main>`,
        },

        answers: [
            {
                id: "a",
                text: "Use meaningful semantic HTML elements.",
            },

            {
                id: "b",
                text: "Ensure text and controls have sufficient color contrast.",
            },

            {
                id: "c",
                text: "Use a logical keyboard navigation order.",
            },

            {
                id: "d",
                text: "Remove visible focus indicators from every interactive element.",
            },
        ],

        correctAnswers: ["a", "b", "c"],

        explanation:
            "Semantic elements, adequate contrast, and keyboard accessibility help users understand and navigate the interface. Visible focus indicators should be retained.",
    },

    /* =====================================================
       QUESTION 20 — MULTIPLE ANSWERS
       PRACTICAL DEBUGGING
    ====================================================== */

    {
        id: 20,

        type: "multiple",

        category: "PRACTICAL DEBUGGING",

        icon: "fa-solid fa-bug",

        difficulty: "advanced",

        title: "Your three-column dashboard overflows on smaller screens. Which changes could help fix the problem?",

        description:
            "Analyze the CSS and select ALL suitable improvements. More than one change may be necessary.",

        visual: {
            type: "code",
            label: "PROBLEMATIC CSS",
            content: `.dashboard {
    display: grid;
    grid-template-columns:
        260px 1fr 260px;
    gap: 24px;
}`,
        },

        answers: [
            {
                id: "a",
                text: "Use a media query to reduce the number of columns on narrow screens.",
            },

            {
                id: "b",
                text: "Allow the flexible content track to shrink using minmax(0, 1fr) where appropriate.",
            },

            {
                id: "c",
                text: "Add min-width: 0 to Grid children that need to shrink below their automatic minimum size.",
            },

            {
                id: "d",
                text: "Increase all three fixed column widths on mobile.",
            },
        ],

        correctAnswers: ["a", "b", "c"],

        explanation:
            "Responsive breakpoints can stack or rearrange columns. minmax(0, 1fr) and min-width: 0 can help prevent content-based minimum sizing from causing unwanted overflow. The best fix depends on the actual content and available width.",
    },
];

/* =========================================================
   03. DATABASE VALIDATION
========================================================= */

export function validateQuestions(questions = QUESTIONS) {
    const errors = [];

    const ids = new Set();

    questions.forEach((question, index) => {
        const position = index + 1;

        if (!question.id) {
            errors.push(`Question ${position}: Missing ID.`);
        }

        if (ids.has(question.id)) {
            errors.push(`Question ${position}: Duplicate ID ${question.id}.`);
        }

        ids.add(question.id);

        if (!["single", "multiple"].includes(question.type)) {
            errors.push(`Question ${question.id}: Invalid question type.`);
        }

        if (!question.title || !question.description) {
            errors.push(`Question ${question.id}: Missing question content.`);
        }

        if (!Array.isArray(question.answers) || question.answers.length < 2) {
            errors.push(
                `Question ${question.id}: At least two answers are required.`,
            );

            return;
        }

        const answerIds = question.answers.map((answer) => answer.id);

        if (new Set(answerIds).size !== answerIds.length) {
            errors.push(`Question ${question.id}: Duplicate answer IDs.`);
        }

        if (
            !Array.isArray(question.correctAnswers) ||
            question.correctAnswers.length === 0
        ) {
            errors.push(`Question ${question.id}: Missing correct answers.`);

            return;
        }

        if (
            question.type === "single" &&
            question.correctAnswers.length !== 1
        ) {
            errors.push(
                `Question ${question.id}: Single questions must have exactly one correct answer.`,
            );
        }

        if (
            question.type === "multiple" &&
            question.correctAnswers.length < 2
        ) {
            errors.push(
                `Question ${question.id}: Multiple questions must have at least two correct answers.`,
            );
        }

        question.correctAnswers.forEach((answerId) => {
            if (!answerIds.includes(answerId)) {
                errors.push(
                    `Question ${question.id}: Invalid correct answer ID "${answerId}".`,
                );
            }
        });

        if (!question.explanation) {
            errors.push(`Question ${question.id}: Missing explanation.`);
        }
    });

    return {
        valid: errors.length === 0,

        total: questions.length,

        single: questions.filter((q) => q.type === "single").length,

        multiple: questions.filter((q) => q.type === "multiple").length,

        errors,
    };
}

/* =========================================================
   04. QUESTION SUMMARY
========================================================= */

export function getQuestionSummary(questions = QUESTIONS) {
    const summary = {
        total: questions.length,

        single: 0,

        multiple: 0,

        beginner: 0,

        intermediate: 0,

        advanced: 0,

        categories: [],
    };

    questions.forEach((question) => {
        if (question.type === "single") {
            summary.single++;
        }

        if (question.type === "multiple") {
            summary.multiple++;
        }

        if (summary[question.difficulty] !== undefined) {
            summary[question.difficulty]++;
        }

        if (!summary.categories.includes(question.category)) {
            summary.categories.push(question.category);
        }
    });

    return summary;
}

/* =========================================================
   05. DATABASE EXPORT
========================================================= */

export default QUESTIONS;

/* =========================================================
   END OF PART 03
   FRONTIER ACADEMY
========================================================= */
