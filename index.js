const express = require("express");
const app = express();

app.use(express.json());

let users = [];

// REGISTER
app.post("/register", (req, res) => {
    const { id, name, email, password } = req.body;

    const exist = users.find(u => u.email === email);
    if (exist) return res.status(400).json({ message: "User exists" });

    const newUser = { id, name, email, password };
    users.push(newUser);

    res.json({ message: "Registered successfully", user: newUser });
});

// LOGIN
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) return res.status(401).json({ message: "Invalid login" });

    res.json({ message: "Login successful", user });
});

// SEARCH
app.get("/search", (req, res) => {
    const { name } = req.query;

    const result = users.filter(u =>
        u.name.toLowerCase().includes(name.toLowerCase())
    );

    res.json(result);
});

// UPDATE
app.put("/update/:id", (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user) return res.status(404).json({ message: "Not found" });

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    res.json({ message: "Updated", user });
});

// DELETE
app.delete("/delete/:id", (req, res) => {
    users = users.filter(u => u.id != req.params.id);
    res.json({ message: "Deleted successfully" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});