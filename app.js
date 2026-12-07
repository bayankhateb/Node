// Bayan khatib 326107646
// Amir hariri 327679049
const express = require('express');
const logger = require('./logger');
const authorize = require('./authorize');

const app = express();
const port = 3000;


app.use(logger);

app.get('/', (req, res) => {
  res.send('ברוכים הבאים לדף הבית!');
});


app.get('/admin', authorize, (req, res) => {
  res.send('ברוכים הבאים לעמוד הניהול!');
});

app.get('/public', (req, res) => {
  res.send('זהו דף ציבורי.');
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});