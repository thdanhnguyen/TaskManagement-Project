const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const db = require('./Config/db');
dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const PORT = process.env.PORT || 3000;
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Task Management API" });
});
app.get("/test-db", async (req, res)=>{
  try{
    const [rows] = await db.query("SELECT 1");
    res.json({
      message: "Database connection successful", rows
    })
  }catch(error){
    console.error(error);
    res.status(500).json({ message: "Database connection failed" });
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

