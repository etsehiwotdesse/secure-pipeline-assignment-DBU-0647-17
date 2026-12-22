const express = require('express');
const { exec } = require('child_process');
const _ = require('lodash');

const app = express();

app.get('/merge', (req, res) => {
  res.json(_.merge({}, req.query));
});

// INTENTIONALLY VULNERABLE: code injection
app.get('/calculate', (req, res) => {
  const result = eval(req.query.math);
  res.json({ result });
});

// INTENTIONALLY VULNERABLE: command injection
app.get('/ping', (req, res) => {
  exec('ping -c 1 ' + req.query.host, (err, stdout) => res.send(stdout));
});

app.listen(3000, () => console.log('Listening on port 3000'));
