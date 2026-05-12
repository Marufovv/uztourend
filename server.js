const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, "data", "businesses.json");
const USERS_FILE = path.join(__dirname, "data", "users.json");
function readBusinesses() {
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(data || "[]");
}

function saveBusinesses(businesses) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(businesses, null, 2));
}

app.get("/", (req, res) => {
  res.send("UZTOUR backend ishlayapti");
});

app.post("/api/businesses", (req, res) => {
  const businesses = readBusinesses();

  const business = {
    id: Date.now(),
    ...req.body,
    status: "pending",
    createdAt: new Date().toLocaleString()
  };

  businesses.push(business);
  saveBusinesses(businesses);

  res.json({
    message: "Biznes ariza qabul qilindi",
    business
  });
});

app.get("/api/admin/businesses", (req, res) => {
  const businesses = readBusinesses();
  res.json(businesses);
});

app.patch("/api/admin/businesses/:id/status", (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;

  let businesses = readBusinesses();

  businesses = businesses.map((b) =>
    b.id === id ? { ...b, status } : b
  );

  saveBusinesses(businesses);

  res.json({ message: "Status updated" });
});

app.delete("/api/admin/businesses/:id", (req, res) => {
  const id = Number(req.params.id);

  let businesses = readBusinesses();
  businesses = businesses.filter((b) => b.id !== id);

  saveBusinesses(businesses);

  res.json({ message: "Business deleted" });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
function readUsers() {
  const data = fs.readFileSync(USERS_FILE, "utf-8");
  return JSON.parse(data || "[]");
}

function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}
app.post("/api/register", (req, res) => {

  const users = readUsers();

  const user = {
    id: Date.now(),
    ...req.body,
    createdAt: new Date().toLocaleString()
  };

  users.push(user);

  saveUsers(users);

  res.json({
    message: "User registered",
    user
  });
});
app.get("/api/admin/users", (req, res) => {
  const users = readUsers();
  res.json(users);
});