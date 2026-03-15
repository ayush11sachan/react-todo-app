# React Day 3 – Counter App (useState)

This project is part of my **React Learning Journey**, where I learn React step-by-step by building practical projects.

On **Day 3**, I learned how to manage dynamic data using **React State** and the **useState Hook**.

---

## 🚀 Project Overview

The **Counter App** is a simple interactive React application where users can increase, decrease, or reset a counter value.

The project demonstrates how React updates the UI automatically when the **state changes**.

---

## 🧠 Concepts Learned

* React State
* `useState` Hook
* Event Handling in React
* Updating UI dynamically
* Functional Components

---

## 🛠 Technologies Used

* JavaScript (ES6)
* React
* Vite
* CSS

---

## 📂 Project Structure

```
src
 ├── App.jsx
 ├── Counter.jsx
 ├── main.jsx
 └── index.css
```

---

## ⚙️ How It Works

The application uses the `useState` hook to store the counter value.

Example:

```
const [count, setCount] = useState(0);
```

* `count` → current state value
* `setCount` → function used to update the state
* `0` → initial value

Whenever the user clicks a button, the state updates and React **re-renders the UI automatically**.

---

## 🎯 Features

* Increase counter
* Decrease counter
* Reset counter
* Dynamic UI updates

---

## 📸 Application Behavior

The counter value updates instantly when buttons are clicked.

Example actions:

```
Increase → increases counter +1
Decrease → decreases counter -1
Reset → resets counter to 0
```

---

## 📚 Learning Goal

The goal of this project was to understand how **state management works in React** and how UI automatically updates when the state changes.

This concept is fundamental for building interactive applications.

---


## 👨‍💻 Author

**Ayush Sachan**

Learning React step-by-step and building projects daily to become a **React Developer**.
