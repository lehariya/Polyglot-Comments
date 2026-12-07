# 🌍 Polyglot Comments – Multilingual Commenting Platform

A full-stack multilingual commenting platform that allows users to communicate across different languages. Users can post comments, translate content, reply to discussions, interact with other users, and receive notifications — all in one place.

Built using **React, Flask, Python, and SQLite**.

## 🚀 Features

### 👤 User Authentication
- User registration and login
- JWT-based authentication
- User profile management
- Preferred language selection
- Profile avatar and location details

### 🌐 Multilingual Communication
- Post comments in different languages
- Translate comments using a LibreTranslate-compatible API
- Language-based comment filtering
- Support for multilingual discussions

### 💬 Comment Management
- Create, edit, and delete your own comments
- Threaded replies
- Like and dislike comments
- Search comments
- Report inappropriate content

### 🔔 Social Features
- Mention users using `@username`
- In-app notifications
- Interactive discussion threads

### 🛡️ Moderation
- Report inappropriate comments
- Administrative moderation endpoints
- Content management support

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Python, Flask |
| Database | SQLite, SQLAlchemy |
| Authentication | JWT |
| API | REST API |
| Translation | LibreTranslate-compatible API |
| Version Control | Git, GitHub |

## 📁 Project Structure

```text
Polyglot-Comments/
│
├── backend/
│   ├── app/
│   ├── tests/
│   ├── run.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── index.html
│
├── README.md
└── .gitignore
```

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the application:

- Python 3.10 or above
- Node.js and npm
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/lehariya/Polyglot-Comments.git
```

Navigate to the project directory:

```bash
cd Polyglot-Comments
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure environment variables using the provided `.env.example` file. Create a `.env` file and update the required values.

Start the Flask backend:

```bash
python run.py
```

Backend URL:

```text
http://127.0.0.1:5000
```

### 3. Frontend Setup

Open a second terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

On Windows PowerShell, if npm commands fail, use `npm.cmd` instead.

## 🔐 Demo Login

Use the following demo account if the seeded demo user is available:

| Field | Value |
|---|---|
| Username | maya |
| Password | DemoPass123! |

You can also register a new account through the application.

**Security note:** Demo credentials are for local testing only. Change or disable demo credentials before production deployment.

## 🌍 Translation Configuration

The application supports translation through a LibreTranslate-compatible API.

To enable translation:
1. Configure the translation endpoint in the backend environment.
2. Ensure the translation service is running and accessible.
3. Select the target language when translating a comment.

Translation will not work until a valid translation service endpoint is configured.

## 🔒 Security

- JWT-based user authentication
- Password-based account access
- User-specific comment editing and deletion
- Report functionality for inappropriate content
- Environment-based configuration

Never commit real secrets, passwords, or private environment files to GitHub.

## 📸 Application Screenshots

Add screenshots of your running application here.

For example:

- Login and registration page
- Main comments dashboard
- Multilingual comments
- Threaded replies
- User profile and notifications

## 🔮 Future Enhancements

- Real-time comments using WebSockets
- More translation providers
- Email notifications
- Advanced admin dashboard
- Additional language support
- Cloud deployment
- Automated testing and CI/CD integration

## 👩‍💻 Author

**Lehariya Banu**

GitHub: [@lehariya](https://github.com/lehariya)

## ⭐ Support

If you find this project useful, consider giving the repository a star!

---

**Polyglot Comments** — Breaking language barriers, one conversation at a time. 🌍
