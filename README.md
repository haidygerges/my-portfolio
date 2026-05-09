# 🌟 Haidy Gerges — Portfolio

A personal portfolio website built with HTML, CSS, JavaScript, and a Node.js/Express backend for the contact form.

## 🚀 Live Demo
> Coming soon...

---

## 🛠️ Tech Stack

**Frontend**
- HTML5, CSS3, JavaScript

**Backend**
- Node.js + Express
- MongoDB (Mongoose)
- Nodemailer (Gmail)

---

## 📁 Project Structure

```
MyPortoflio/
├── index.html        # Main page
├── style.css         # Styles
├── script.js         # Frontend JS
├── images/           # Project screenshots & assets
└── src/              # Backend (Node.js)
    ├── server.js
    ├── config/
    ├── controllers/
    ├── models/
    ├── routes/
    ├── package.json
    └── .env.example  ← copy this to .env and fill your values
```

---

## ⚙️ Run Locally

### Frontend
Just open `index.html` in your browser.

### Backend
```bash
cd src
npm install
cp .env.example .env
# Fill in your MONGO_URI and EMAIL credentials in .env
npm run dev
```

---

## 🌐 Deploy (Backend on Render)

1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Set **Root Directory** to `src`
5. Set **Build Command**: `npm install`
6. Set **Start Command**: `node server.js`
7. Add your environment variables from `.env` in the Render dashboard
8. Deploy! 🎉

---

## 📬 Contact
**Haidy Gerges** — haidygerges07@gmail.com
