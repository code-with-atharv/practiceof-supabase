const express = require('express');
const app = express();
const supabase = require('./usermodel');

app.get('/', (req, res) => {
  res.send("hey");
});

app.get('/create', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .insert({
        name: "atharv",
        username: "athacom",
        email: "atharv@gmail.com"
      })
      .select();

    if (error) throw error;
    res.send(data);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.get('/users', async (req, res) => {
  try {
    const { data, error } = await supabase.from('users').select('*');
    if (error) throw error;
    res.send(data);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(3000);
