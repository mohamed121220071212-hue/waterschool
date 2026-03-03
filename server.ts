import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import cors from "cors";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

const PORT = 3000;
const DATA_FILE = path.resolve(process.cwd(), "data.json");
const JWT_SECRET = "water-school-secret-key-2024";
const ADMIN_CREDENTIALS = { username: "admin@wateracademy.com", password: "SecureAdmin123!" };

// Initial data structure if file doesn't exist
const DEFAULT_DATA = {
  subjects: [],
  announcements: [
    { id: "1", text: "مرحباً بكم في منصة مدرسة المياه المطورة!", type: "info", date: new Date().toISOString() }
  ]
};

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    }
  });

  app.use(cors());
  app.use(express.json({ limit: '50mb' }));
  app.use(cookieParser());

  // Load or initialize data
  let appData = DEFAULT_DATA;
  if (fs.existsSync(DATA_FILE)) {
    try {
      appData = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
    } catch (e) {
      console.error("Error loading data file, using defaults");
    }
  } else {
    fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_DATA, null, 2));
  }

  // Middleware to check admin auth
  const authenticateAdmin = (req: any, res: any, next: any) => {
    const token = req.cookies.admin_token || req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.admin = decoded;
      next();
    } catch (err) {
      return res.status(401).json({ error: "Invalid token" });
    }
  };

  // API Routes
  app.get("/api/data", (req, res) => {
    res.json(appData);
  });

  app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: "24h" });
      res.cookie("admin_token", token, { httpOnly: true, secure: true, sameSite: 'none' });
      res.json({ success: true, token });
    } else {
      res.status(401).json({ error: "بيانات الدخول غير صحيحة" });
    }
  });

  app.post("/api/admin/update", authenticateAdmin, (req, res) => {
    const { subjects, announcements } = req.body;
    if (subjects) appData.subjects = subjects;
    if (announcements) appData.announcements = announcements;

    fs.writeFileSync(DATA_FILE, JSON.stringify(appData, null, 2));
    
    // Broadcast update to all clients
    io.emit("data_updated", appData);
    
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(process.cwd(), "dist/index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  io.on("connection", (socket) => {
    console.log("Client connected");
    socket.emit("data_updated", appData);
  });
}

startServer();
