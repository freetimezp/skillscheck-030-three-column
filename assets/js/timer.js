/* =========================================
   SKILL CHECK 030 — THREE-COLUMN LAYOUT
   PART 06 — TIMER ENGINE
========================================= */

/* =========================================
   01. TIMER CLASS
========================================= */

export class QuizTimer {
    constructor(options = {}) {
        this.options = {
            onTick: options.onTick || null,
            interval: options.interval || 250,
        };

        this.startedAt = null;
        this.pausedAt = null;

        this.elapsedBeforePause = 0;

        this.intervalId = null;

        this.running = false;
        this.paused = false;
        this.finished = false;
    }

    /* =====================================
       02. GET ELAPSED TIME
    ===================================== */

    getElapsed() {
        if (this.finished || this.paused) {
            return this.elapsedBeforePause;
        }

        if (!this.running || this.startedAt === null) {
            return this.elapsedBeforePause;
        }

        return this.elapsedBeforePause + (Date.now() - this.startedAt);
    }

    /* =====================================
       03. GET ELAPSED SECONDS
    ===================================== */

    getSeconds() {
        return Math.floor(this.getElapsed() / 1000);
    }

    /* =====================================
       04. FORMAT TIME
    ===================================== */

    format(milliseconds = this.getElapsed()) {
        const totalSeconds = Math.floor(milliseconds / 1000);

        const hours = Math.floor(totalSeconds / 3600);

        const minutes = Math.floor((totalSeconds % 3600) / 60);

        const seconds = totalSeconds % 60;

        const pad = (value) => String(value).padStart(2, "0");

        if (hours > 0) {
            return [pad(hours), pad(minutes), pad(seconds)].join(":");
        }

        return [pad(minutes), pad(seconds)].join(":");
    }

    /* =====================================
       05. EMIT TIMER UPDATE
    ===================================== */

    emit() {
        if (typeof this.options.onTick !== "function") {
            return;
        }

        this.options.onTick({
            milliseconds: this.getElapsed(),
            seconds: this.getSeconds(),
            formatted: this.format(),

            running: this.running,
            paused: this.paused,
            finished: this.finished,
        });
    }

    /* =====================================
       06. START TIMER
    ===================================== */

    start() {
        if (this.running || this.finished) {
            return false;
        }

        if (this.paused) {
            return this.resume();
        }

        this.startedAt = Date.now();

        this.running = true;
        this.paused = false;

        this.startInterval();

        this.emit();

        return true;
    }

    /* =====================================
       07. START UPDATE INTERVAL
    ===================================== */

    startInterval() {
        this.stopInterval();

        this.intervalId = setInterval(() => {
            if (!this.running || this.paused) {
                return;
            }

            this.emit();
        }, this.options.interval);
    }

    /* =====================================
       08. STOP UPDATE INTERVAL
    ===================================== */

    stopInterval() {
        if (this.intervalId !== null) {
            clearInterval(this.intervalId);

            this.intervalId = null;
        }
    }

    /* =====================================
       09. PAUSE TIMER
    ===================================== */

    pause() {
        if (!this.running || this.finished) {
            return false;
        }

        this.elapsedBeforePause = this.getElapsed();

        this.running = false;
        this.paused = true;

        this.pausedAt = Date.now();

        this.stopInterval();

        this.emit();

        return true;
    }

    /* =====================================
       10. RESUME TIMER
    ===================================== */

    resume() {
        if (!this.paused || this.finished) {
            return false;
        }

        this.startedAt = Date.now();

        this.running = true;
        this.paused = false;

        this.pausedAt = null;

        this.startInterval();

        this.emit();

        return true;
    }

    /* =====================================
       11. STOP TIMER
    ===================================== */

    stop() {
        if (this.finished) {
            return this.getState();
        }

        // Capture final elapsed time
        if (this.running) {
            this.elapsedBeforePause = this.getElapsed();
        }

        this.running = false;
        this.paused = false;
        this.finished = true;

        this.startedAt = null;
        this.pausedAt = null;

        this.stopInterval();

        this.emit();

        return this.getState();
    }

    /* =====================================
       12. RESET TIMER
    ===================================== */

    reset() {
        this.stopInterval();

        this.startedAt = null;
        this.pausedAt = null;

        this.elapsedBeforePause = 0;

        this.running = false;
        this.paused = false;
        this.finished = false;

        this.emit();

        return this.getState();
    }

    /* =====================================
       13. GET TIMER STATE
    ===================================== */

    getState() {
        const milliseconds = this.getElapsed();

        return {
            milliseconds,

            seconds: Math.floor(milliseconds / 1000),

            formatted: this.format(milliseconds),

            running: this.running,
            paused: this.paused,
            finished: this.finished,
        };
    }

    /* =====================================
       14. DESTROY TIMER
    ===================================== */

    destroy() {
        this.stopInterval();

        this.startedAt = null;
        this.pausedAt = null;

        this.running = false;
        this.paused = false;

        this.finished = true;
    }
}

/* =========================================
   15. FACTORY FUNCTION
========================================= */

export function createTimer(options = {}) {
    return new QuizTimer(options);
}

/* =========================================
   16. DEFAULT EXPORT
========================================= */

export default createTimer;
