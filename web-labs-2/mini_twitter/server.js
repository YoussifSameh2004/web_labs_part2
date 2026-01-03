  const express = require("express");
  const app = express();

  app.use(express.json());

  let posts = [];
  let nextId = 1;

  app.get("/", (req, res) => {
    res.send("Welcome to the Posts API");
  });

  app.post("/posts", (req, res) => {
    const newPost = {
      id: nextId++,
      title: req.body.title,
      content: req.body.content
    };

    posts.push(newPost);
    res.status(201).json(newPost);
  });

  app.get("/posts", (req, res) => {
    res.json(posts);
  });

  app.get("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  });

  app.put("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    post.title = req.body.title;
    post.content = req.body.content;

    res.json(post);
  });

  app.delete("/posts/:id", (req, res) => {
    const index = posts.findIndex(p => p.id == req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: "Post not found" });
    }

    posts.splice(index, 1);
    res.json({ message: "Post deleted" });
  });

  app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
  });
