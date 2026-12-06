# Password Checker

A clean, responsive password validation interface built with HTML, CSS, and JavaScript.

![Password checker - default state](screenshots/default-state.png)

## Features

- Real-time validation while typing
- Minimum length requirement of 10 characters
- At least one letter requirement
- At least one number or supported special character requirement
- Confirmation password matching feedback
- Clear success and error indicators
- Responsive dark-themed interface

## How It Works

The requirement checks pass when the password contains:

- At least 10 characters
- At least one letter
- At least one number or special character (`#`, `?`, `!`, or `&`)
- The confirmation field provides a separate visual match indicator: green when it matches and red when it differs.

Each requirement updates as the user types. A green checkmark indicates a passed requirement, while a red icon indicates an unmet requirement after the Create Password button is clicked.

## Screenshots

### Default State

![Default state](screenshots/default-state.png)

### Valid Password State

![Valid password state](screenshots/valid-state.png)

## Run Locally

1. Download or clone the project.
2. Open `index.html` directly in your browser, or serve the folder with a local server:

   ```bash
   python -m http.server 4173
   ```

3. Visit `http://127.0.0.1:4173`.

## Project Structure

```text
Password Checker/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── default-state.png
    └── valid-state.png
```
