const express = require('express');
const app = express();

// THIS FIXES CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET');
    next();
});

app.get('/data', (req, res) => {
    res.json({message: 'Hello from the server!'});
});

app.listen(3000);
console.log('Server running on port 3000');