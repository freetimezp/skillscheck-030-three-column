/* =========================================
   SKILL CHECK 030 — THREE-COLUMN LAYOUT
   PART 04 — SHARED STORAGE ENGINE
========================================= */

import { QUIZ_CONFIG } from "./questions.js";

/* =========================================
   01. STORAGE CONFIGURATION
========================================= */

const STORAGE_KEY = "freetimezp:roadmap:skill-check-results:v1";

const TEST_ID = QUIZ_CONFIG.testId;
const TEST_TITLE = QUIZ_CONFIG.title;

const HISTORY_LIMIT = QUIZ_CONFIG.historyLimit || 20;
const SCHEMA_VERSION = 1;

/* =========================================
   02. DEFAULT DATA STRUCTURE
========================================= */

function createDefaultStorage() {
    return {
        schemaVersion: SCHEMA_VERSION,
        updatedAt: new Date().toISOString(),
        tests: {},
    };
}

function createDefaultTestData() {
    return {
        testId: TEST_ID,
        title: TEST_TITLE,
        attempts: 0,
        latest: {},
        best: {},
        history: [],
    };
}

/* =========================================
   03. STORAGE AVAILABILITY
========================================= */

export function isStorageAvailable() {
    try {
        const testKey = "__skillcheck_storage_test__";

        localStorage.setItem(testKey, "available");
        localStorage.removeItem(testKey);

        return true;
    } catch (error) {
        console.warn("[SkillCheck 030] Local storage unavailable:", error);

        return false;
    }
}

/* =========================================
   04. READ AND VALIDATE STORAGE
========================================= */

function parseStorage() {
    if (!isStorageAvailable()) {
        return {
            data: createDefaultStorage(),
            valid: false,
            unavailable: true,
        };
    }

    const rawData = localStorage.getItem(STORAGE_KEY);

    // First-time visitor
    if (rawData === null) {
        return {
            data: createDefaultStorage(),
            valid: true,
            exists: false,
        };
    }

    try {
        const parsed = JSON.parse(rawData);

        // Validate the root structure
        if (
            !parsed ||
            typeof parsed !== "object" ||
            Array.isArray(parsed) ||
            !parsed.tests ||
            typeof parsed.tests !== "object" ||
            Array.isArray(parsed.tests)
        ) {
            throw new Error("Invalid storage structure.");
        }

        return {
            data: {
                ...parsed,
                schemaVersion: parsed.schemaVersion || SCHEMA_VERSION,
                updatedAt: parsed.updatedAt || new Date().toISOString(),
                tests: parsed.tests,
            },
            valid: true,
            exists: true,
        };
    } catch (error) {
        console.error("[SkillCheck 030] Could not read stored results:", error);

        return {
            data: createDefaultStorage(),
            valid: false,
            corrupted: true,
        };
    }
}

/* =========================================
   05. PUBLIC STORAGE READER
========================================= */

export function readStorage() {
    const result = parseStorage();

    return result.data;
}

/* =========================================
   06. GET CURRENT TEST DATA
========================================= */

export function getTestData() {
    const storage = readStorage();

    const existing = storage.tests[TEST_ID];

    if (!existing) {
        return createDefaultTestData();
    }

    return {
        ...createDefaultTestData(),
        ...existing,

        // Keep history predictable
        history: Array.isArray(existing.history) ? existing.history : [],
    };
}

/* =========================================
   07. RESULT GETTERS
========================================= */

export function getHistory() {
    return getTestData().history;
}

export function getLatest() {
    return getTestData().latest;
}

export function getBest() {
    return getTestData().best;
}

export function getAttempts() {
    return getTestData().attempts;
}

/* =========================================
   08. BEST RESULT COMPARISON
========================================= */

function isBetterResult(newResult, currentBest) {
    if (!currentBest || !Object.keys(currentBest).length) {
        return true;
    }

    // Higher percentage wins
    if (newResult.percentage > currentBest.percentage) {
        return true;
    }

    // If percentages match, compare raw scores
    if (
        newResult.percentage === currentBest.percentage &&
        newResult.score > currentBest.score
    ) {
        return true;
    }

    return false;
}

/* =========================================
   09. SAVE QUIZ ATTEMPT
========================================= */

export function saveAttempt(score, total, percentage, duration = 0) {
    const parsed = parseStorage();

    // Never overwrite unreadable existing data
    if (!parsed.valid) {
        return {
            success: false,
            error: parsed.unavailable
                ? "Local storage is unavailable."
                : "Existing roadmap data could not be read. Nothing was overwritten.",
        };
    }

    // Validate incoming result
    if (
        !Number.isFinite(score) ||
        !Number.isFinite(total) ||
        !Number.isFinite(percentage) ||
        !Number.isFinite(duration) ||
        total <= 0 ||
        score < 0 ||
        score > total
    ) {
        return {
            success: false,
            error: "Invalid quiz result.",
        };
    }

    const storage = parsed.data;

    const previousTest = storage.tests[TEST_ID] || {};

    const previousHistory = Array.isArray(previousTest.history)
        ? previousTest.history
        : [];

    const previousBest = previousTest.best || {};

    // Create a new attempt
    const attempt = {
        score,
        total,
        percentage,
        completedAt: new Date().toISOString(),
        duration,
    };

    // Compare with previous best
    const best = isBetterResult(attempt, previousBest) ? attempt : previousBest;

    // Update only this test
    const updatedTest = {
        testId: TEST_ID,
        title: TEST_TITLE,

        attempts: (Number(previousTest.attempts) || 0) + 1,

        latest: attempt,
        best,

        history: [attempt, ...previousHistory].slice(0, HISTORY_LIMIT),
    };

    // Preserve every other test
    const updatedStorage = {
        ...storage,

        schemaVersion: SCHEMA_VERSION,
        updatedAt: new Date().toISOString(),

        tests: {
            ...storage.tests,
            [TEST_ID]: updatedTest,
        },
    };

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStorage));

        return {
            success: true,
            attempt,
            best,
            attempts: updatedTest.attempts,
            history: updatedTest.history,
        };
    } catch (error) {
        console.error("[SkillCheck 030] Could not save results:", error);

        return {
            success: false,
            error: "Could not save your results.",
        };
    }
}

/* =========================================
   10. CLEAR CURRENT TEST DATA
   Does not clear other skill checks.
========================================= */

export function clearTestData() {
    const parsed = parseStorage();

    if (!parsed.valid) {
        return {
            success: false,
            error: "Storage could not be read.",
        };
    }

    const storage = parsed.data;

    const updatedStorage = {
        ...storage,

        updatedAt: new Date().toISOString(),

        tests: {
            ...storage.tests,
        },
    };

    delete updatedStorage.tests[TEST_ID];

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStorage));

        return {
            success: true,
        };
    } catch (error) {
        console.error("[SkillCheck 030] Could not clear test data:", error);

        return {
            success: false,
            error: "Could not clear test data.",
        };
    }
}

/* =========================================
   11. STORAGE DEBUG INFORMATION
========================================= */

export function getStorageInfo() {
    const storage = readStorage();
    const testData = getTestData();

    return {
        storageKey: STORAGE_KEY,
        schemaVersion: storage.schemaVersion,
        testId: TEST_ID,
        attempts: testData.attempts,
        historyCount: testData.history.length,
        historyLimit: HISTORY_LIMIT,
        available: isStorageAvailable(),
    };
}
