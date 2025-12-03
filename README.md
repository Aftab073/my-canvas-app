## 🚀 Overview

This project is a **modern visual canvas editor** inspired by tools like n8n, Make.com, and Miro.
It includes:

* A **custom node engine** using React Flow
* **Dark/Light theme toggle**
* **Query Node** with mocked API response + streaming effect
* **Custom Shape Node** (elegant card style + resizable)
* **Drag-and-drop node creation** from the toolbar
* **Keyboard shortcuts** (`Delete` to remove selected nodes)
* A polished, modern UI built with Tailwind CSS
* A simple **FastAPI backend** to simulate query processing

This assignment demonstrates UI/UX quality, custom node design, state management, backend integration, and canvas interactions.

---

## 🛠 Tech Stack

### **Frontend**

* React (Vite)
* React Flow v11
* Tailwind CSS 3.x
* @reactflow/node-resizer
* Lucide Icons

### **Backend**

* FastAPI
* Uvicorn
* Pydantic

---

## 🎨 Features (Implemented Exactly as Required)

### ✅ **1. Theme Toggle (Light / Dark)**

* Global theme state
* Tailwind class-based dark mode
* Canvas grid, nodes, and UI adapt instantly

---

### ✅ **2. Custom “Query Node” with Streaming API Response**

* User enters a query
* Backend returns a mock response
* Frontend simulates **letter-by-letter streaming**
* Shows loading state & animated cursor
* Works in both light/dark themes

---

### ✅ **3. Custom “Shape Node”**

* Clean, modern card UI
* Resizable (four-corner resizer)
* Drag highlight effect (border + shadow glow)
* Connectable from top/bottom handles

---

### ✅ **4. Add Node via Toolbar**

* Single “Square” tool
* **Click:** instantly adds a ShapeNode
* **Drag → Drop:** place node exactly where dropped
* Behaves like modern canvas editors (Make.com / Miro)

---

### ✅ **5. Keyboard Shortcuts**

* **Delete / Backspace:** removes selected nodes
* Removes connected edges automatically

---

### ✅ **6. FastAPI Mock Backend**

Simple endpoint:

```
POST /query
```

Returns:

* Simulated processing delay
* Formatted, multiline mock response
* Used by the Query Node

---

## 📂 Folder Structure

```
src/
  components/
    canvas/
      FlowCanvas.jsx
    layout/
      TopBar.jsx
      BottomToolbar.jsx
    nodes/
      QueryNode.jsx
      ShapeNode.jsx
  main.jsx
  App.jsx
  index.css
backend/
  main.py
  requirements.txt
```

---

## ▶️ Running the Project

### **Frontend**

```sh
npm install
npm run dev
```

Runs on:
👉 [http://localhost:5173](http://localhost:5173)

---

### **Backend**

```sh
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Runs on:
👉 [http://localhost:8000/query](http://localhost:8000/query)

---

## 🧪 Testing Features

* Switch theme using toggle in top bar
* Drag the canvas to pan
* Scroll to zoom
* Move nodes freely
* Create new nodes via:

  * Square button click
  * Square button drag & drop
* Select any node → press Delete
* Open QueryNode → enter text → “Run Query”

---

## 💡 Notes

* This is a **frontend-heavy assignment** showcasing UI/UX and canvas interactions
* Backend is only for simulating real API flow
* The project is structured for easy extension (custom nodes, workflows, AI tools etc.)

---

