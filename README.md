# Chrome Extension for Time Tracking and Productivity Analytics


A Chrome extension that tracks time spent on websites, classifies them as **productive** or **unproductive**, and generates a **weekly productivity report** with a score.

---

## 🚀 Features

✔ Tracks time spent on each website  
✔ Identifies **productive**, **unproductive**, and **neutral** sites  
✔ Displays a **visual dashboard** with time bars  
✔ Calculates **weekly productivity score**  
✔ Stores data using **Node.js + MongoDB backend**  

---

## 🖥️ Tech Stack

**Frontend (Chrome Extension)**
- HTML
- CSS
- JavaScript
- Chrome Extensions API (Manifest V3)

**Backend**
- Node.js
- Express.js
- MongoDB (Mongoose)

---

## 📂 Project Structure

```
Productivity-Tracker/
│
├── extension/
│   ├── dashboard/
│   │   ├── index.html      → Dashboard UI
│   │   ├── style.css       → Styling
│   │   └── script.js       → Dashboard logic
│   │
│   ├── background.js       → Time tracking logic
│   ├── popup.html          → Extension popup
│   ├── popup.js
│   └── manifest.json       → Chrome extension config
│
├── server/
│   ├── server.js           → Backend server
│   ├── package.json
│   └── node_modules/
```

---

## ⚙️ How It Works

### 1️⃣ Time Tracking
The extension listens to active tab changes and tracks how long a user stays on each website.

### 2️⃣ Classification
Websites are categorized into:
- 🟢 **Productive** (e.g., coding, learning sites)
- 🔴 **Unproductive** (e.g., entertainment/social media)
- ⚪ **Neutral**

### 3️⃣ Dashboard
The dashboard displays:
- Time spent per website
- Visual progress bars
- Productive vs Unproductive time
- Weekly Productivity Score (%)

### 4️⃣ Backend Storage
All tracked time data is sent to a Node.js server and stored in MongoDB for persistence.

---

## 🛠️ Setup Instructions

### 🔹 Step 1: Start Backend

```bash
cd server
npm install
node server.js
```

Server runs at:
```
http://localhost:5000
```

---

### 🔹 Step 2: Load Chrome Extension

1. Open Chrome  
2. Go to: `chrome://extensions/`  
3. Enable **Developer Mode**  
4. Click **Load unpacked**  
5. Select the **extension** folder  

---

### 🔹 Step 3: Use the Extension

- Browse websites normally  
- Click the extension icon → Open Dashboard  
- View time tracking & productivity report  

---

## 📊 Weekly Productivity Report

The dashboard calculates:

```
Productivity Score = (Productive Time / Total Time) × 100
```

This gives a percentage showing how effectively time was spent online.

---

## 📸 Example Output

- chatgpt.com → Productive (Green Bar)  
- youtube.com → Unproductive (Red Bar)  
- Productivity Score → 89%  

---
## 📸 Application Preview

Below is a screenshot of the Productivity Time Tracker dashboard showing:

• Weekly Productivity Report  
• Time spent on websites  
• Productive vs Unproductive classification  
• Visual progress bars  

![Productivity Dashboard](dashboard.png)


## 👨‍💻 Author

**Rishindhar Reddy**  

