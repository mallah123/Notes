# 📝 Notes Management System (Full Stack App)

A full-stack Notes Management System built using **React, Node.js, Express, and PostgreSQL**.  
This application allows users to create, read, update, delete, and search notes efficiently with a clean UI and robust backend API.

---

## 🚀 Features

### 📌 Core Features
- Create new notes
- View all notes
- Edit existing notes
- Delete notes with confirmation
- Search notes by title and content
- Real-time updates

### 📌 UI Features
- Responsive design (Bootstrap)
- Loading state
- Empty state handling
- Modal view for full note details
- Clean and user-friendly interface

---

## 🛠️ Tech Stack

### Frontend:
- React.js
- Axios
- Bootstrap

### Backend:
- Node.js
- Express.js
- PostgreSQL (pg)

### Tools:
- Postman (API testing)
- Git & GitHub

---

## 📂 Project Structure
notes-app/
│
├── backend/
│ ├── server.js
│ ├── db.js
│ ├── routes/
│ │ └── notes.js
│ ├── .env
│
├── frontend/
│ ├── src/
│ │ ├── App.js
│ │ ├── api.js
│ │ ├── components/
│ │ ├── NoteForm.js
│ │ ├── NoteList.js
│ │ ├── SearchBar.js




---

## 🗄️ Database Schema (PostgreSQL)

```sql
CREATE TABLE notes (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);


git clone https://github.com/your-username/notes-app.git
cd notes-app


cd backend
npm install



DB_USER=postgres
DB_HOST=localhost
DB_NAME=notes_db
DB_PASSWORD=your_password
DB_PORT=5432



node server.js


cd frontend
npm install
npm start