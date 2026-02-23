# 🏗️ FOUR WALL SUPPLYS - Web Application


## 🚀 Features
* **Time-Based Access**: The server uses custom middleware to ensure the site is only accessible during business hours (Mon-Fri, 9:00 - 17:00).
* **Server-Side Rendering**: Built using **Express.js** and **EJS** templates.
* **Modular Design**: Uses EJS partials for a consistent navigation bar across all pages.

## 🛠️ Technology Stack
* **Backend**: Node.js, Express.js
* **Frontend**: EJS, CSS3
* **Tools**: Nodemon (Development)

## 📅 Working Hours Logic
The application checks the system time:
- ✅ **Available**: Monday to Friday, 09:00 to 17:00.
- ❌ **Offline**: Weekends and after hours.