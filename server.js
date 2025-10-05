require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files from the current directory
app.use(express.static(__dirname));

// Route to serve the main HTML page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'weather.html'));
});

// Route to fetch weather data (with new detailed logging)
app.get('/weather', async (req, res) => {
    const city = req.query.city;
    const apiKey = process.env.API_KEY;

    if (!city) {
        return res.status(400).json({ message: 'City is required' });
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    // --- New Logging Added Below ---
    console.log(`\nAttempting to fetch weather for "${city}"...`);
    console.log('Requesting URL:', url);

    try {
        const response = await fetch(url);
        const data = await response.json();

        // Log the full response from OpenWeatherMap to the terminal
        console.log('--- OpenWeatherMap Response ---');
        console.log(JSON.stringify(data, null, 2)); // This prints the data in a readable format
        console.log('-----------------------------');

        res.status(response.status).json(data);

    } catch (err) {
        console.error('!!! An error occurred during the fetch operation !!!');
        console.error(err);
        res.status(500).json({ message: 'Failed to fetch weather data. Check the server terminal for detailed logs.' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});