const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  let errorMessage = '';
  if (!weight || !height || weight <= 0 || height <= 0) {
    errorMessage = 'Please enter positive numbers for weight and height!';
  }

  const bmi = weight && height ? weight / (height * height) : 0;
  let category = '';
  let color = '';

  if (bmi < 18.5 && bmi > 0) {
    category = 'Underweight';
    color = '#3399ff';
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = 'Normal weight';
    color = '#33cc66';
  } else if (bmi >= 25 && bmi < 29.9) {
    category = 'Overweight';
    color = '#ffcc33';
  } else if (bmi >= 30) {
    category = 'Obese';
    color = '#ff3366';
  }

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>BMI Result</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <div class="container result-container animate">
        <h1>BMI Result</h1>
        ${errorMessage ? `<h2 style="color:red;">${errorMessage}</h2>` : `
          <h2>Your BMI: ${bmi.toFixed(2)}</h2>
          <h3 style="color:${color};">${category}</h3>
        `}
        <a href="/">Calculate Again</a>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
