console.log("Notes.js is running");
var age = 25;
const addnum = (a, b) => a + b;
module.exports = {
    age,
    addnum
};
// console.log("Server is starting...");
// function add(x, y) {
//     return x + y;
// }
//
// var add = function (a, b) {
//     return a + b;
// }
// var add = (m, n) => m + n;
// var add = (p, q) => {
//     return p + q;
// }
// var result = add(5, 3);
// (function () {
//     console.log("dfughh");
// })();
// console.log("Result of addition: " + result);
// function callback() {
//     console.log(" calling the callback");

// }
// var add = function (x, y, callback) {
//     var result = x + y;
//     console.log(" result" + result);
//     callback();
// }
// add(5, 3, function () {
//     console.log(" calling the callback");
// });
// var fs = require('fs');
// var os = require('os');
// var user = os.userInfo();
// console.log(user);
// console.log(user.username);
// fs.appendFile('greetings.txt', 'Hello' + user.username + '!\n', () => {
//     console.log('File is created');
// // });
// var notes = require('./notes.js');
// console.log(notes.age);
// var result = notes.addnum(5, 6);
// console.log(result);
// app.get('/chicken', (req, res) => {
//     res.send('sure sir,i would love  to serve you chicken')
// })
// app.get('/paneer', (req, res) => {
//     res.send('sure sir,i would love  to serve you paneer')
// })
// app.get('/idli', (req, res) => {
//     var customized_idli = {
//         idli_type: 'rava idli',
//         size: 'large',
//         is_sambar: true,
//         is_chutney: false

//     }
//     res.send(customized_idli)
// })
// app.post('/items', (req, res) => {
//     res.send('you can add items using this endpoint')
// })
// const jsonstring = ' {"name":"nirakar","age":21,"city":"dkl"}'
// const jsonobject = JSON.parse(jsonstring);
// console.log(jsonobject.name);
// console.log(typeof jsonstring);