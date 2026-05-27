const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {

    res.send("Blog API Running");
});

let posts = [

    {
        id: 1,
        title: "First Blog",
        content: "Learning REST API"
    }
];

app.get("/posts", (req, res) => {

    res.json(posts);
});

app.get("/posts/:id", (req, res) => {

    const post = posts.find(
        (p) => p.id == req.params.id
    );

    res.json(post);
});

app.post("/posts", (req, res) => {

    const newPost = {

        id: posts.length + 1,

        title: req.body.title,

        content: req.body.content
    };

    posts.push(newPost);

    res.json(newPost);
});

app.put("/posts/:id", (req, res) => {

    const post = posts.find(
        (p) => p.id == req.params.id
    );

    post.title = req.body.title;

    post.content = req.body.content;

    res.json(post);
});

app.delete("/posts/:id", (req, res) => {

    posts = posts.filter(
        (p) => p.id != req.params.id
    );

    res.json({

        message: "Post deleted"
    });
});

app.listen(5000, () => {

    console.log(
        "Server running on port 5000"
    );
});