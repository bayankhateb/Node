// Bayan khatib 326107646
// Amir hariri 327679049
const express = require('express');
const app = express();
const port = 3000;


app.use((req, res, next) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.write('<p>Hello1</p>');
  next();
});


app.use((req, res, next) => {
  res.write('<p>Hello2</p>');
  next();
});


app.use('/users', (req, res) => {
  res.write('<h1>אזור משתמשים</h1>');
  res.write('<p>הגעת למסלול שמתחיל ב-users/</p>');
  res.end();
});


app.use((req, res) => {
  res.write('<h1>דף הבית</h1>');
  res.write('<p>זהו התוכן עבור כל שאר המסלולים</p>');
  res.end();
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});