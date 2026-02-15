# Glassmorphism Quiz App

A modern, responsive quiz application built with vanilla HTML, CSS, and JavaScript. This project features a stunning glassmorphism user interface and dynamically fetches Computer Science questions from the Open Trivia Database.

[View Repository](https://github.com/vishalpandey880/Quiz_Generator_1)

## Features

- **Dynamic Question Fetching**: Retrieves real-time questions from the [Open Trivia Database](https://opentdb.com/) (Category: Science: Computers).
- **Glassmorphism Design**: proper use of transparency, blur, and shadows to create a modern feel.
- **Interactive UI**:
  - Smooth transitions and hover effects.
  - Visual feedback for correct/incorrect answers.
  - Progress tracking (Question X/Y).
- **Score System**: Tracks your score throughout the quiz.
- **Social Sharing**: Share your results easily via:
  - Twitter
  - WhatsApp
  - Copy to Clipboard
- **Responsive Layout**: Optimized for both desktop and mobile devices.

## Technologies Used

- **HTML5**: Semantic structure.
- **CSS3**: Custom variables, Flexbox/Grid, Backdrop Filter (for glass effect), and gradients.
- **JavaScript (ES6+)**:
  - `Fetch API` for getting questions.
  - `Async/Await` for asynchronous operations.
  - DOM manipulation for dynamic content.

## How to Use

1. **Clone the repository**:
   ```bash
   git clone https://github.com/vishalpandey880/Quiz_Generator_1.git
   ```
2. **Open the project folder**:
   ```bash
   cd Quiz_Generator_1
   ```
3. **Open `Index.html`**:
   - Simply double-click the file to open it in your browser.
   - Alternatively, use a live server extension (vs-code) for development.

## Project Structure

- `Index.html`: Main HTML structure.
- `Styles.css`: All styling, animations, and responsive rules.
- `Sandbox.js`: Core logic for fetching questions, game state, and event listeners.

## Customization

You can easily customize the quiz topic by modifying the API URL in `Sandbox.js`:
```javascript
// Sandbox.js - line 47
const res = await fetch('https://opentdb.com/api.php?amount=10&category=18&type=multiple');
// Change 'category=18' to another category ID from Open Trivia DB.
```

## Credits

- Fonts: [Poppins](https://fonts.google.com/specimen/Poppins) by Google Fonts.
- Icons/Assets: Uses text-based UI (no external image assets required).
