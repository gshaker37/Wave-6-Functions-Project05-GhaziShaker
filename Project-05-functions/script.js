const subjectInput = document.getElementById("subjectInput");
const minutesInput = document.getElementById("minutesInput");
const difficultySelect = document.getElementById("difficultySelect");
const buildPlanBtn = document.getElementById("buildPlanBtn");
const planOutput = document.getElementById("planOutput");

function validateInputs(subject, minutes) {
if (subject.trim() === "") {
    return "Please enter a subject to study";
}
if (isNaN(minutes) || minutes < 10) {
    return "Please enter at least 10 minutes for your study time.";
}

if (subject.trim() !== "" && minutes >= 10) {
    return ""
}
};

function calculatePomodoroBlocks(minutes) {
    const BLOCK_LENGTH = 25;
    return Math.floor(minutes / BLOCK_LENGTH);
};

function getBreakLengthByDifficulty(difficulty) {
    if (difficulty === "easy") {
        return 3
    }
    else if (difficulty === "medium") {
        return 5
    }
    else if (difficulty === "hard") {
        return 8
    }
    else {
        return 5
    };
};

function getFocusMessage(difficulty) {
    if (difficulty === "easy") {
        return "You got this! Stay consistent and don't rush";
    }
    else if (difficulty === "medium") {
        return "Great challenge level. Stay focused and take smart breaks";
    }
    else if (difficulty === "hard") {
        return "Deep work time. Be kind to yourself. One block at a time";
    }
    else {
        return "Good job."
    }
};

function buildStudyPlanText(subject, minutes, difficulty) {
    let errorMessage = validateInputs(subject, minutes);
    if (errorMessage !== "") {
        return errorMessage;
    }
    const blocks = calculatePomodoroBlocks(minutes);
    const breakLength = getBreakLengthByDifficulty(difficulty);
    const focusMessage = getFocusMessage(difficulty);

    if (blocks === 0) {
        return "Use flashcards."
    }
    if (blocks >= 1) {
        let totalFocusTime = blocks * 25;
        let totalBreakTime = (blocks - 1) * breakLength;
        let estimatedTotalUsed = totalFocusTime + totalBreakTime;

        const finalText = `
        Study Plan for: ${subject}
        Difficulty: ${difficulty}
        Total Time Available: ${minutes} minutes
        
        Summary:
        Pomodoro Blocks: ${blocks}
        Break Length: ${breakLength} minutes
        
        Timing:
        Estimated total used: ${estimatedTotalUsed}
        
        Plan:
        Focus for 25 minutes.
        Take a break in between blocks.
        Keep going until blocks are complete.`;

        return finalText;
    }
};

function handleBuildPlan() {
    const subject = subjectInput.value;
    const minutes = Number(minutesInput.value);
    const difficulty = difficultySelect.value;
    const planText = buildStudyPlanText(subject, minutes, difficulty);

    planOutput.textContent = planText;
};

buildPlanBtn.addEventListener("click", handleBuildPlan);
