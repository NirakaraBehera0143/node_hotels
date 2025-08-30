
// import express from 'express' or
const express = require('express');
const app = express() ;
const db = require('./db');
const Person = require('./models/person');
const Menu = require('./models/menu');
//middleware
const bodyparser = require('body-parser');
app.use(bodyparser.json());
//routes

app.get('/', (req, res) => {
    res.send('Hello ,welcome to my  hotel......')
})


const personRoutes = require('./routes/personRoutes');
const menuroutes = require('./routes/menuroutes');
app.use('/menu', menuroutes);

app.use('/person', personRoutes);
app.listen(3000, () => {
    console.log("server is up on port 3000");
})
