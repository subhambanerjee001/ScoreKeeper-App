# 🏏 React Score Keeper

A simple and interactive **Cricket Score Keeper** built using **React.js**.
This application allows users to track **runs and wickets** in real time with an animated and responsive UI.

---

## 🚀 Features

* 📊 Live cricket score tracking
* ➕ Add runs (0,1,2,3,4,6)
* ❌ Add wickets
* 🛑 Automatically stops scoring after **10 wickets**
* 🎨 Modern animated UI with hover effects
* ⚡ Built with **React Hooks (useState)**
* 📱 Responsive layout

---

## 🖥️ Demo

You can check the live project here:

🔗 

---

## 📂 Project Structure

```
Score-Keeper
│
├── src
│   ├── components
│   │   └── ScoreKeeper.jsx
│   │
│   ├── styles
│   │   └── ScoreKeeper.css
│   │
│   ├── App.js
│   └── index.js
│
└── package.json
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/score-keeper.git
```

Move to the project folder:

```bash
cd score-keeper
```

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm start
```

The app will run at:

```
http://localhost:3000
```

---

## 🧠 How It Works

The application uses **React's `useState` hook** to manage two states:

* **Runs**
* **Wickets**

### Logic

* Runs increase when run buttons are clicked.
* Wickets increase when **W** button is pressed.
* Once **10 wickets** are reached, scoring stops.

Example logic:

```javascript
const [runs, setRuns] = useState(0);
const [wickets, setWickets] = useState(0);
```

---

## 🎨 UI Features

* Animated gradient background
* Glassmorphism design
* Hover button animations
* Responsive scoreboard display

---

## 🛠️ Built With

* **React.js**
* **JavaScript (ES6)**
* **CSS3 Animations**
* **HTML5**

---

## 📸 Preview

```
Score: 45 / 3

[0] [1] [2] [3]
[4] [6] [W]
```

---

## 🌟 Future Improvements

* Overs tracking
* Player scorecard
* Ball history
* Match summary
* Dark / light mode
* Cricket sound effects

---

## 👨‍💻 Author

**Subham Banerjee**
B.Tech CSE Student

---

## 📜 License

This project is open source and free to use.
