
const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
        <h1>Welcome to PaaS!</h1>
        <h2>My First Cloud Application</h2>
        <p>Successfully deployed using Render.</p>
        <p>Application is running on the cloud.</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
