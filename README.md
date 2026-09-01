# 🍳 Recipe App

A recipe discovery web application built with **React and Vite**, designed to display and explore recipes through a clean and responsive interface.

## ✨ Features

* 🍽️ Browse recipe content
* 📖 View recipe information
* 🧩 Component-based React architecture
* 📱 Responsive user interface
* ⚡ Fast development and build workflow with Vite
* 🎨 Clean and simple recipe-focused UI

## 🛠️ Tech Stack

* **React** — Building the user interface
* **JavaScript** — Application logic
* **Vite** — Development and build tooling
* **CSS** — Styling and layout

## 🌐 API Used

This project uses the **TheMealDB API** to fetch recipe data.

**API:** TheMealDB
**Base URL:**

```text
https://www.themealdb.com/api/json/v1/1/
```

### Example Endpoint

```text
https://www.themealdb.com/api/json/v1/1/random.php
```

This endpoint retrieves a random meal with recipe details.

## 🛠️ Tech Stack

* **React** — Building the user interface
* **JavaScript** — Application logic
* **Vite** — Development and build tooling
* **TheMealDB API** — Recipe data
* **CSS** — Styling and layout

## 🔄 How It Works

```text
TheMealDB API
      ↓
   Fetch JSON
      ↓
   React App
      ↓
Reusable Components
      ↓
  Recipe Interface
```

The application requests recipe data from TheMealDB API, processes the JSON response, and displays the relevant recipe information through React components.

## 📁 Project Structure

```text
Recipe-App/
│
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   │   └── recipe/
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── eslint.config.js
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/SanchitaGupta7/Recipe-App.git
cd Recipe-App
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🌐 Live Demo

[View the Live Application](https://recipe-app-ruby-one.vercel.app/)

## 📸 Preview

<img width="959" height="500" alt="image" src="https://github.com/user-attachments/assets/4e6b93d9-2125-42aa-80ed-e9f15f70b898" />

## 📚 What I Learned

This project helped me practice:

* Building interfaces with React
* Working with external REST APIs
* Fetching and consuming JSON data
* Rendering dynamic API data
* Creating reusable React components
* Organizing a React project into separate features
* Building responsive web interfaces
* Using Vite for modern frontend development

## 👩‍💻 Author

**Sanchita Gupta**

---
