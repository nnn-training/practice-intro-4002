const { Hono } = require("hono");

const app = new Hono();

app.get("/", (c) => {
  return c.text("Some photos");
});

app.get('/:title', (c) => {
  return c.text("hoge")
});

module.exports = app;
