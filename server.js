const express = require("express");
const cors = require("cors");
const { randomUUID } = require("crypto");
const { getMockResponse } = require("./mockdata");

const app = express();
app.use(cors());
app.use(express.json());


let sessions = []; 

// Start new session
app.post("/api/chat/start", (req, res) => {
  const id = randomUUID();

  sessions.push({
    id,
    title: "New Chat",
    history: []
  });

  res.json({ sessionId: id });
});

// Ask question
app.post("/api/chat/ask", (req, res) => {
  const { sessionId, question } = req.body;

  const session = sessions.find(s => s.id === sessionId);
  if (!session) return res.status(404).json({ error: "Session not found" });

  const answer = getMockResponse(question);

  session.history.push({ question, answer });

  // Auto-title using first question
  if (session.title === "New Chat")
    session.title = question.slice(0, 20) + "...";

  res.json(answer);
});

// Fetch all sessions
app.get("/api/sessions", (req, res) => {
  const list = sessions.map(s => ({
    id: s.id,
    title: s.title
  }));
  res.json(list);
});

// Fetch full history for a session
app.get("/api/sessions/:id", (req, res) => {
  const session = sessions.find(s => s.id === req.params.id);
  if (!session) return res.status(404).json({ error: "Session not found" });
  res.json(session);
});

app.listen(5000, () => console.log("backend running on port 5000"));
