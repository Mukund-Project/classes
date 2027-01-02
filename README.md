# Classes

Code from every class, one folder per class.

| Folder | Topic | Runs in |
|---|---|---|
| `class_1_demo` | HTML, CSS and Tailwind | Browser |
| `class_2_demo` | Page structure, CSS and Tailwind | Browser |
| `class_3_demo` | JavaScript basics | Browser console |
| `class_4_demo` | DOM, events, async and APIs | Browser |
| `class_5_demo` | Node.js and the first server | Terminal |
| `letschat_live` | letsChat backend (classes 7 and 8): Express, MongoDB, login and chat | Terminal |

## Before you start

1. Install [VS Code](https://code.visualstudio.com) with the **Live Server** extension, and [Node.js](https://nodejs.org) 22 or newer.
2. Get the code:

```bash
git clone https://github.com/Mukund-Project/classes.git
cd classes
```

## Classes 1 to 4 (browser)

1. Open the class folder in VS Code.
2. Right-click the demo's `.html` file and choose **Open with Live Server**. In class 2, start with `index.html`, which links to every demo.
3. For class 3, press F12 and open the **Console** to see the output.

The Tailwind demos and the GitHub finder need internet.

## Class 5 (Node.js)

Start each command from the `class_5_demo` folder. Press Ctrl + C to stop a server.

| Demo | Commands |
|---|---|
| Hello Node | `cd 01-hello-node`, then `node script.js` |
| Blocking | `cd 02-blocking`, then `node call-stack.js`, `node blocking.js` or `node non-blocking.js` |
| Folder structure | See below |
| Modules | `cd 04-modules`, then `node script.js` |
| First server | `cd 05-first-server`, then `node server.js`, and open http://localhost:3000 |

For `03-folder-structure`:

1. Create a file named `.env` in that folder with `PORT=3000`.
2. Run `npm start`.
3. Open http://localhost:3000/users

## letsChat backend (classes 7 and 8)

1. Create a free cluster on [MongoDB Atlas](https://cloud.mongodb.com). Add a database user, and add your IP address under Network Access.
2. Install the packages:

```bash
cd letschat_live/backend
npm install
```

3. Create a file named `.env` in `letschat_live/backend`:

```
PORT=3000
MONGO_URI=your Atlas connection string
SECRET_KEY=any long random text
```

4. Start the server and wait for `MongoDB connected successfully`:

```bash
npm run dev
```

5. Optional: add sample data. Run this once, in a second terminal in the same folder:

```bash
node src/seed.js
```

6. Test with Postman. After seeding, log in with `POST http://localhost:3000/api/auth/login` and this JSON body:

```json
{ "email": "john@test.com", "password": "temp123" }
```

7. Copy `User.token` from the answer and send it with the requests marked "Yes" below, as the header `Authorization: Bearer <token>`. It lasts 1 hour.

| Request | Token | Body or query |
|---|---|---|
| `POST /api/auth/register` | No | `username`, `email`, `password` |
| `POST /api/auth/login` | No | `email`, `password` |
| `GET /api/auth/me` | Yes | |
| `GET /api/users` | Yes | `?query=jane` (optional) |
| `GET /api/users/:id` | Yes | |
| `GET /api/search/search` | Yes | `?query=jane` |
| `POST /api/conversations` | Yes | `requestedUserId` |
| `GET /api/conversations` | Yes | |
| `POST /api/messages` | Yes | `conversationId`, `text` |
| `GET /api/messages/:conversationId` | Yes | `?limit=20` (optional) |

## Common problems

| Problem | Fix |
|---|---|
| `EADDRINUSE` | Another server is using port 3000. Stop it with Ctrl + C. |
| `Could not connect to any servers` | Add your IP address in Atlas under Network Access. |
| `No token provided` or `Invalid token` | Log in again and send the new token. |
| `.env: not found` in class 5 | Create the `.env` file first. |

Never commit your `.env` file. It holds your passwords.
