const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

app.get('/api/message', (req, res) => {
  res.json({ message: "Hello from Express backend!" });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});