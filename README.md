# Simple Web-Based Multiple Choice Quiz App

This is a small static web app that presents a multiple-choice quiz one question at a time, gives immediate feedback on selections, and displays the final score.

Files
- `index.html` — main page
- `styles.css` — styling
- `script.js` — quiz logic and data

How to run
1. Open `index.html` directly in your browser (double-click or right-click -> Open with...).
2. Or run a lightweight local server (recommended for some browsers):

   - Using Python 3 (PowerShell):

     ```powershell
     python -m http.server 8000
     # then open http://localhost:8000 in your browser
     ```

Behavior / Contract
- Inputs: user clicks a choice button for each question.
- Outputs: immediate visual feedback (correct/incorrect); final score after last question.
- Error modes: UI disables repeated answers; `Next` is disabled until an answer is chosen.

Notes and Edge Cases
- Accessible roles and aria attributes are included for screen readers.
- The app prevents changing answers after a selection to keep scoring simple.
- To extend: change `questions` in `script.js`, or fetch questions from an API and handle pagination.

If you want small additions (timer, progress bar, per-question explanations, persistent high scores), tell me which and I'll add them.