# 📚 Online Book Review Application

A RESTful API built with Node.js & Express.js for managing book reviews with JWT authentication.

---

## 🚀 Setup

```bash
npm install
node index.js
```

Server runs on `http://localhost:5000`

---

## 📌 API Endpoints

### General Users (No Auth Required)

| Task | Method | Endpoint | Description |
|------|--------|----------|-------------|
| 1 | GET | `/books/` | Get all books |
| 2 | GET | `/books/isbn/:isbn` | Get book by ISBN |
| 3 | GET | `/books/author/:author` | Get books by author |
| 4 | GET | `/books/title/:title` | Get books by title |
| 5 | GET | `/books/review/:isbn` | Get reviews for a book |

### Auth Endpoints

| Task | Method | Endpoint | Description |
|------|--------|----------|-------------|
| 6 | POST | `/customer/register` | Register new user |
| 7 | POST | `/customer/login` | Login (returns JWT token) |

### Registered Users (JWT Token Required)

| Task | Method | Endpoint | Description |
|------|--------|----------|-------------|
| 8 | PUT | `/books/auth/review/:isbn?review=TEXT` | Add/modify own review |
| 9 | DELETE | `/books/auth/review/:isbn` | Delete own review |

---

## 🧪 Test with cURL

### Task 1 – Get All Books
```bash
curl -X GET http://localhost:5000/books/
```

### Task 2 – Get Book by ISBN
```bash
curl -X GET http://localhost:5000/books/isbn/1
```

### Task 3 – Get Books by Author
```bash
curl -X GET http://localhost:5000/books/author/Austen
```

### Task 4 – Get Books by Title
```bash
curl -X GET http://localhost:5000/books/title/Pride
```

### Task 5 – Get Reviews
```bash
curl -X GET http://localhost:5000/books/review/1
```

### Task 6 – Register
```bash
curl -X POST http://localhost:5000/customer/register \
  -H "Content-Type: application/json" \
  -d '{"username": "amir", "password": "123456"}'
```

### Task 7 – Login (save token)
```bash
curl -X POST http://localhost:5000/customer/login \
  -H "Content-Type: application/json" \
  -d '{"username": "amir", "password": "123456"}'
```

### Task 8 – Add Review (replace TOKEN)
```bash
curl -X PUT "http://localhost:5000/books/auth/review/1?review=GreatBook" \
  -H "Authorization: Bearer TOKEN"
```

### Task 9 – Delete Review
```bash
curl -X DELETE http://localhost:5000/books/auth/review/1 \
  -H "Authorization: Bearer TOKEN"
```

---

## 🔄 Tasks 10–13: Async Node.js Client

Start the server first, then in a second terminal:

```bash
node node_tasks.js
```

- **Task 10**: `getAllBooks()` – async/await with callback
- **Task 11**: `searchByISBN()` – Promises
- **Task 12**: `searchByAuthor()` – async/await
- **Task 13**: `searchByTitle()` – async/await

---

## 🏗️ Project Structure

```
bookshop/
├── index.js           # Main server
├── node_tasks.js      # Tasks 10-13 (async/promises)
├── auth/
│   └── middleware.js  # JWT authentication middleware
└── router/
    ├── booksdb.js     # Book data
    ├── usersdb.js     # Users array
    ├── general.js     # Tasks 1-5, 8-9 (book routes)
    └── auth_users.js  # Tasks 6-7 (register/login)
```
