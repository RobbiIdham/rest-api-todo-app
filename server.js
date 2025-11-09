//server
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

//Middleware
app.use(cors());
app.use(express.json());

let database = [
  { id: 1, deskripsi: "Belajar Node.js", completed: false },
  { id: 2, deskripsi: "Belajar React.jsx", completed: false },
  { id: 3, deskripsi: "Belajar Html dan Css", completed: true },
  { id: 4, deskripsi: "Belajar Express", completed: false },
  { id: 5, deskripsi: "Belajar Javascript", completed: false },
];

let nextId = 6;

//Routes API

//1. mendapatkan semua data
app.get("/api/todo", (req, res) => {
  res.status(200).json(database);
});

//2. menambahkan data
app.post("/api/todo", (req, res) => {
  const { deskripsi } = req.body;
  if (!deskripsi) {
    return res.status(400).json({ mesagge: "Deskripsi tidak boleh kosong" });
  }

  const newData = {
    id: nextId++,
    deskripsi,
    completed: false,
  };

  database.push(newData);
  res.status(201).json(newData);
});

//3. update data
app.put("/api/todo/:id", (req, res) => {
  const reqId = parseInt(req.params.id);
  const databaseIndex = database.findIndex((data) => data.id === reqId);

  if (databaseIndex === -1) {
    return res.status(404).json({ mesagge: "data tidak ditemukan" });
  }
  database[databaseIndex].completed = !database[databaseIndex].completed;
  res.json(database[databaseIndex]);
});

//4. Menghapus data
app.delete("/api/todo/:id", (req, res) => {
  const reqId = parseInt(req.params.id);
  const databaseIndex = database.findIndex((data) => data.id === reqId);

  if (databaseIndex === -1) {
    res.status(404).json({ mesagge: "data tidak ditemukan" });
  }

  database.splice(databaseIndex, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`server running on port http://localhost:${PORT}`);
});
