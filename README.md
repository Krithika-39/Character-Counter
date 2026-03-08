# Character-Counter

This project is a simple **Feedback Form** created using **HTML, JavaScript, and Tailwind CSS**.
The form allows users to enter feedback using a **textarea**, with a limit of **200 characters**.
A **character counter** helps users see how many characters they have typed.

This project focuses on **frontend development only**, implementing validation and user interaction using JavaScript while styling the interface with Tailwind CSS.

---

## Technologies Used

* **HTML5** – Structure of the form
* **Tailwind CSS** – Styling the form layout
* **JavaScript** – Handling character count and validation

---

## Features

* Feedback textarea input
* Character counter display (0/200)
* Limits feedback to **200 characters**
* Displays alert if the limit is exceeded
* Prevents submitting empty feedback
* Clear button to remove text
* Styled using Tailwind CSS
* Responsive and simple UI

---

## Form Validation Rules

The feedback form follows these validation conditions:

1. **Feedback cannot be empty**
2. **Maximum character limit is 200**
3. A **character counter updates in real time**
4. If the user exceeds 200 characters, an **alert message appears**

---

## How It Works

1. The user types feedback inside the **textarea**.
2. A **character counter updates automatically** as the user types.
3. If the feedback exceeds **200 characters**, the user receives an alert message.
4. When the **Submit button** is clicked:

   * The form checks if feedback is empty.
   * If valid, a **confirmation message** is displayed.

---

## Project Structure

```
feedback-form/
│
├── index.html
├── script.js
└── README.md
```

## Purpose of the Project

This project was developed to practice:

* Creating HTML forms
* Styling with Tailwind CSS
* Implementing JavaScript validation
* Handling textarea input
* Managing character limits and counters

---

## Future Improvements

Possible improvements for this project include:

* Display remaining characters instead of typed characters
* Add animations for success messages
* Improve mobile responsiveness
* Store feedback using backend integration

---

## Conclusion

This project demonstrates how to build a **feedback form with a character limit and validation using JavaScript**, while applying **Tailwind CSS for modern UI styling**.
It is a beginner-friendly project that helps understand **form handling and frontend validation techniques**.
