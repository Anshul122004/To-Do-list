# ✅ To-Do List App

A clean, minimal to-do list app built with vanilla HTML, CSS and JavaScript.

---

## 📁 Project Structure

```
todo-app/
├── index.html   → App structure & layout
├── style.css    → Styling & dark theme
├── app.js       → All JavaScript logic
└── README.md    → Project documentation
```

---

## 🚀 How to Run

1. Download all files into the same folder
2. Open `index.html` in your browser
3. That's it — no installs needed!

---

## ✨ Features

- ➕ Add new tasks
- ✅ Mark tasks as complete
- 🗑️ Delete individual tasks
- 🔽 Filter by All / Active / Completed
- 🧹 Clear all completed tasks at once
- 🔢 Live task counter
- 💾 Tasks saved to localStorage (persist on refresh)

---

## 🧠 JavaScript Concepts Used

| Concept | Where used |
|---|---|
| `querySelector` / `getElementById` | Selecting HTML elements |
| `addEventListener` | Button clicks, checkbox, delete |
| `createElement` / `innerHTML` | Creating task items dynamically |
| `classList.add/remove/toggle/contains` | Toggling styles on tasks |
| `forEach` | Looping through tasks and filter buttons |
| `dataset` | Reading data-filter attribute on buttons |
| `localStorage` | Saving and loading tasks on refresh |
| `JSON.stringify` / `JSON.parse` | Converting tasks array to string and back |
| Event Delegation | Listening on parent for dynamic elements |

---

## 🗺️ How the JS Works

### Adding a task
```
User types → clicks "+ Add"
→ read input value
→ create <li> element
→ append to task list
→ clear input
→ update count
```

### Completing a task
```
User clicks checkbox
→ toggle 'checked' on checkbox
→ toggle 'done' on text (strikethrough)
→ toggle 'done-item' on <li>
→ update count
```

### Deleting a task
```
User clicks ✕
→ get parent <li>
→ remove it from DOM
→ check if list is empty
→ update count
```

### Filtering tasks
```
User clicks filter button
→ remove 'active' from all buttons
→ add 'active' to clicked button
→ loop through all tasks
→ show/hide based on filter type
```

---

## 💡 Key Learning — Event Delegation

Tasks are created dynamically by JS so we can't attach events directly to them. Instead we listen on the **parent** element:

```js
// ❌ Won't work for dynamic elements
document.querySelector('.delete-btn').addEventListener('click', ...)

// ✅ Correct way — listen on parent
taskList.addEventListener('click', function(e) {
  if (e.target.classList.contains('delete-btn')) {
    // handle delete
  }
})
```

---

## 🎯 Built By

Built step by step as a JavaScript learning project.
Focused only on JS logic — HTML & CSS were provided as a base.
