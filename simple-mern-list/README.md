# Simple MERN List App

A very beginner-friendly MERN stack app. You can add items to a list, view them, and delete them.

## Folder Structure

```text
simple-mern-list/
  client/   React frontend
  server/   Express + MongoDB backend
```

## Requirements

- Node.js
- MongoDB running locally, or a MongoDB Atlas connection string
- VS Code

## Setup

Open this folder in VS Code:

```bash
cd simple-mern-list
```

Install dependencies:

```bash
npm install
cd client
npm install
cd ../server
npm install
cd ..
```

Create your server environment file:

```bash
copy server\.env.example server\.env
```

If you use local MongoDB, you can keep this value:

```text
MONGO_URI=mongodb://127.0.0.1:27017/simple_mern_list
```

## Run The App

From the `simple-mern-list` folder:

```bash
npm run dev
```

Then open:

```text
http://localhost:5173
```

The backend runs on:

```text
http://localhost:5000
```

## What This App Teaches

- React state and forms
- Express API routes
- MongoDB and Mongoose models
- Connecting frontend and backend
- Basic create, read, and delete operations
