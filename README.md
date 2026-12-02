<div align="center">

<img src="docs/assets/banner.png" alt="DataLand banner" width="100%" />

# DataQuest: Rise of DataLand

### A Story-Driven Serious Game for Learning NoSQL Databases

*Key-Value · Document · Wide-Column · Graph*

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.4-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express_4-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-mongo:7-2496ED?logo=docker&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

[**▶ Watch the demo video**](https://github.com/habsaouidikra/DataLand-NoSQL-Serious-Game/releases/download/v1.0.0/VideoDataLand.mp4) ·
[Gameplay](#-gameplay-walkthrough) ·
[Pedagogy](#-pedagogical-design) ·
[Architecture](#-system-architecture) ·
[Getting Started](#-getting-started)

</div>

---

## 📖 Abstract

**DataQuest: Rise of DataLand** is a web-based *serious game* that teaches the four main families of NoSQL databases. The game uses a story: the villain **NullLord** has corrupted the kingdom of DataLand, and the player, **Nova the Data Explorer**, must restore four towns. Each town represents one NoSQL paradigm (**Redis**, **MongoDB**, **Cassandra** and **Neo4j**). To restore a town, the player completes a series of exercises: multiple-choice questions, drag-and-drop matching, code completion and debugging.

The project explores how narrative, immediate feedback and progressive unlocking can make abstract database concepts more engaging and easier to remember than traditional lecture material.

> Developed as an academic project for a **NoSQL Databases** course by **Chaabani & Habsaoui**.

---

## 🎯 Learning Objectives

By the end of the game, a player should be able to:

1. **Distinguish** the four NoSQL data models and say which use cases suit each one.
2. **Write** basic commands and queries in each paradigm: Redis commands, MongoDB query operators, Cassandra CQL and Neo4j Cypher.
3. **Apply** data-modeling principles such as TTL and caching, embedding versus referencing, partition and clustering keys, and graph relationships.
4. **Find and fix** common mistakes in NoSQL queries.
5. **Choose** the right NoSQL family for a given data shape and access pattern (tested in the final boss level).

---

## 🗺️ Game World & Curriculum

| # | Town | Database | NoSQL Family | Concepts Covered |
|:-:|------|----------|--------------|------------------|
| 1 | 🔑 **Key-Value Town** | Redis | Key-Value | `SET` / `GET` / `DEL`, `EXPIRE` & TTL, hashes (`HGET`), caching & sessions |
| 2 | 🌲 **Document Town** | MongoDB | Document | Collections, documents, embedding vs. referencing, `$gte`, `$in`, `$set`, `find`, `updateOne` |
| 3 | 🏛️ **Wide-Column Town** | Cassandra | Wide-Column | Partition keys, clustering columns, query-first table design, distribution |
| 4 | 🌐 **Graph Town** | Neo4j | Graph | Nodes, relationships, labels, properties, Cypher `MATCH` patterns |
| ⚡ | **NullLord Core** | All | Mixed | Choosing the right NoSQL model for a given scenario |

Towns unlock **in sequence**. The final core opens only after all four towns are restored.

---

## 🧠 Pedagogical Design

### Activity types

Each town contains four challenge types, which move up through Bloom's taxonomy:

| Activity | Cognitive Level | Example |
|----------|-----------------|---------|
| **Choose the Right Answer** | Remember / Understand | *"What does TTL mean in Redis?"* |
| **Glide & Match** (drag-and-drop) | Understand / Analyze | Match each concept to its definition |
| **Code Completion** | Apply | `db.orders.find({ total: { ___: 100 } })` → `$gte` |
| **Fix the Error** | Analyze / Evaluate | Repair `db.users.find({ age: { gte: 18 } })` |

### Game mechanics that support learning

- **Study summaries:** each town includes a short lesson card (core idea, best use, key commands) that the player can read before the mission.
- **Immediate feedback:** every answer is explained right away, with hints and explanations.
- **Scoring and stars:** each challenge is worth 25 points (100 per town). Stars are awarded at ≥ 60 % (pass, ★), ≥ 70 % (★★) and ≥ 85 % (★★★).
- **Spaced retry:** after **3 consecutive failures**, the town locks for **4 hours**. This discourages trial-and-error guessing and encourages the player to review the material.
- **Visual progress:** corrupted towns go from dark red to glowing blue as the player masters each paradigm.
- **Narrative framing:** an animated three-scene intro and an ending give the player a reason to keep going.

---

## 🎮 Gameplay Walkthrough

### 1. Landing page

The player enters a hero name and starts the adventure.

<img src="docs/screenshots/01-landing.png" alt="Landing page" width="100%" />

### 2. Story intro

Three animated scenes tell the story: DataLand before the breach, NullLord's attack, and Nova being chosen.

<table>
  <tr>
    <td><img src="docs/screenshots/02-intro-healthy.png" alt="Intro scene 1" /></td>
    <td><img src="docs/screenshots/03-intro-attack.png" alt="Intro scene 2" /></td>
    <td><img src="docs/screenshots/04-intro-hero.png" alt="Intro scene 3" /></td>
  </tr>
  <tr align="center">
    <td><sub>Before the breach</sub></td>
    <td><sub>NullLord attacks</sub></td>
    <td><sub>The hero is chosen</sub></td>
  </tr>
</table>

### 3. Rules and world map

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/05-how-to-play.png" alt="How to play" /></td>
    <td width="50%"><img src="docs/screenshots/06-world-map.png" alt="World map" /></td>
  </tr>
  <tr align="center">
    <td><sub>How to play</sub></td>
    <td><sub>Corrupted world map: towns unlock one after another</sub></td>
  </tr>
</table>

### 4. Entering a town

Each town opens with a mission briefing and a study summary.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/07-town-redis.png" alt="Redis town" /></td>
    <td width="50%"><img src="docs/screenshots/08-study-summary.png" alt="Study summary" /></td>
  </tr>
  <tr align="center">
    <td><sub>Mission briefing: Key-Value Town</sub></td>
    <td><sub>Study summary before the challenges</sub></td>
  </tr>
</table>

### 5. Challenges

<img src="docs/screenshots/09-challenge-quiz.png" alt="Quiz challenge" width="100%" />

### 6. Restored DataLand

When all four towns are restored, the network lights up and the final **NullLord Core** opens.

<img src="docs/screenshots/10-world-restored.png" alt="Restored world" width="100%" />

### 🎬 Demo video

A full gameplay recording is attached to the [**v1.0.0 release**](https://github.com/habsaouidikra/DataLand-NoSQL-Serious-Game/releases/tag/v1.0.0).

[![Watch the demo](https://img.shields.io/badge/▶_Watch_Demo-VideoDataLand.mp4-FF0000?style=for-the-badge)](https://github.com/habsaouidikra/DataLand-NoSQL-Serious-Game/releases/download/v1.0.0/VideoDataLand.mp4)

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    subgraph Client["🖥️ Frontend (React + Vite)"]
        UI[Game screens<br/>Intro · Map · Towns · Challenges]
        DATA[levels.js<br/>Story & level data]
        LS[(localStorage<br/>Save state)]
        UI --> DATA
        UI <--> LS
    end

    subgraph Server["⚙️ Backend (Node.js + Express)"]
        API[REST API<br/>/api/players · /api/progress]
        ODM[Mongoose models<br/>Player · Progress]
        API --> ODM
    end

    DB[(🍃 MongoDB 7<br/>Docker)]

    UI -. HTTP / JSON .-> API
    ODM --> DB
```

| Layer | Technology | Role |
|-------|-----------|------|
| **Frontend** | React 18, Vite 6, CSS animations | Game engine, story scenes, challenges, scoring. Progress is saved in the browser's `localStorage`, so the game runs without a server. |
| **Backend** | Node.js, Express 4, Mongoose 8 | REST API for player profiles, saved progress per activity, a leaderboard, and enforcement of the server-side lock rule. |
| **Database** | MongoDB 7 (Docker) | Document store for `players` and `progress` collections. |

### Data model

```mermaid
erDiagram
    PLAYER ||--o{ PROGRESS : "has"
    PLAYER {
        ObjectId _id
        string   username  "unique"
        number   totalScore
        date     createdAt
        date     updatedAt
    }
    PROGRESS {
        ObjectId _id
        ObjectId playerId   "ref Player"
        string   town       "redis | mongodb | cassandra | neo4j"
        string   activityType "quiz | drag-drop | code-completion | fix-error"
        number   score
        number   stars      "0-3"
        number   attempts
        boolean  completed
        date     lockedUntil
    }
```

There is a **compound unique index** on `{ playerId, town, activityType }`, which keeps exactly one progress document per player and activity. Saving progress is an *upsert*.

### REST API

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`  | `/` | Health check |
| `POST` | `/api/players` | Create a player, or return the existing one, by `username` |
| `GET`  | `/api/players` | List all players sorted by `totalScore` (leaderboard) |
| `GET`  | `/api/players/:id` | Get one player |
| `POST` | `/api/progress` | Save or update the progress of one activity (locks the activity for 4 h after 3 failed attempts) |
| `GET`  | `/api/progress/:playerId` | Get all progress records for a player |

<details>
<summary><b>Example request: save progress</b></summary>

```http
POST /api/progress
Content-Type: application/json

{
  "playerId": "665f1c...",
  "town": "mongodb",
  "activityType": "quiz",
  "score": 90,
  "stars": 3,
  "completed": true,
  "failed": false
}
```
</details>

---

## 📁 Repository Structure

```
DataLand-NoSQL-Serious-Game/
├── frontend/                  # React + Vite game client
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── main.jsx           # Entry point
│       ├── App.jsx            # Game engine, screens & challenge logic
│       ├── LandingPage.jsx    # Title screen
│       ├── styles.css         # Visual theme & animations
│       ├── data/levels.js     # Story scenes, towns & level content
│       └── assets/            # Images
├── backend/                   # Express + MongoDB REST API
│   ├── server.js
│   ├── .env.example
│   └── src/
│       ├── config/db.js       # MongoDB connection
│       ├── models/            # Player, Progress schemas
│       └── routes/            # playerRoutes, progressRoutes
├── docs/
│   ├── assets/                # README banner
│   └── screenshots/           # Gameplay screenshots
├── docker-compose.yml         # Local MongoDB
├── LICENSE
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (only needed for the backend)

### Quick start: play the game

The frontend runs on its own:

```bash
cd frontend
npm install
npm run dev
```

Then open **http://localhost:5173**.

### Full stack: game + API + database

**1. Start MongoDB**

```bash
docker compose up -d
```

**2. Start the backend**

```bash
cd backend
cp .env.example .env      # on Windows: copy .env.example .env
npm install
npm run dev               # → http://localhost:5000
```

`.env` variables:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/dataquest_dataland
CLIENT_URL=http://localhost:5173
```

**3. Start the frontend** (in a second terminal)

```bash
cd frontend
npm install
npm run dev               # → http://localhost:5173
```

| Service | URL |
|---------|-----|
| 🎮 Game | http://localhost:5173 |
| ⚙️ API  | http://localhost:5000 |
| 🍃 MongoDB | mongodb://127.0.0.1:27017 |

### Production build

```bash
cd frontend
npm run build             # output in frontend/dist
```

---

## 🔭 Future Work

- Connect the frontend to the REST API so progress syncs across devices, and add an in-game leaderboard.
- Add more NoSQL families, such as time-series (InfluxDB) and search engines (Elasticsearch).
- Collect learning analytics, for example time per challenge and common mistakes, to evaluate how effective the game is.
- Run a user study comparing learning outcomes with traditional lectures.

---

## 👥 Authors

| | |
|---|---|
| **Chaabani** | Co-author: game design & development |
| **Habsaoui** | Co-author: game design & development |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

<div align="center">
<sub>Made with 💙 to help DataLand shine again.</sub>
</div>
