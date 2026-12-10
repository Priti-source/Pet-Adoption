require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const petRouter = require('./Routes/PetRoute')
const AdoptFormRoute = require('./Routes/AdoptFormRoutes')
const AdminRoute = require('./Routes/AdminRoutes')
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const authRoutes=require("./Routes/AuthRoutes")


const app = express();

app.use(cors());

//app.use('/images', express.static(path.join(__dirname, 'images')));

app.use('/images', (req, res, next) => {
  const filePath = path.join(__dirname, 'images', req.path);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Image not found' });
  }
  next();
}, express.static(path.join(__dirname, 'images')));


app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(petRouter)
app.use('/form', AdoptFormRoute)
app.use('/admin', AdminRoute)
app.use("/auth",authRoutes);


mongoose.connect(process.env.DB, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 10000, // 10 seconds
})

    .then(() => {
        console.log('Connected to DB');
        const PORT = 4000;
        app.listen(PORT, () => {
            console.log(`Listening on port ${PORT}`)
        })
    })
    .catch((err) => {
        console.error(err);
    })