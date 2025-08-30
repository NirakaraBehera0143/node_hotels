const mongoose = require('mongoose');
//define mongoose connection url
const mongourl = 'mongodb://localhost:27017/hotel'
//mongodb connection
mongoose.connect(mongourl, {

    useNewUrlParser: true,
    useUnifiedTopology: true
})
//grt default conection
//mongoose  mainatince a default db connection
const db = mongoose.connection;
//event listener for db connection
db.on('connected', () => {
    console.log("connected to mongodb server");
});
db.on('error', (err) => {
    console.log(" mongodb connection  error", err);
});
db.on('disconnected', () => {
    console.log("mongodb disconnected");
});
module.exports = db;