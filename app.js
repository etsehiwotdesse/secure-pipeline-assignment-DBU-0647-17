const express = require('express');
const _ = require('lodash');

const app = express();

app.get('/merge', (req, res) => {
  res.json(_.merge({}, req.query));
});

// FIXED: input is converted to numbers and never executed
app.get('/calculate', (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return res.status(400).json({ error: 'a and b must be numbers' });
  }
  return res.json({ result: a + b });
});

app.listen(3000, () => console.log('Listening on port 3000'));
