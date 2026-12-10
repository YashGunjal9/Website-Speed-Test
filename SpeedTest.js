const http = require('http');

// Speed test (Ping Simulation)

// Measure how long it takes to connect to a website

// ----Roadmap----
// 1. Ping Website
function pingWebsite(url) {
    // Remove protocol from URL if present
    const hostname = url.replace(/(^https?:\/\/)/, '').replace(/\/$/, '');

    console.log(`Testing connection to ${hostname}`);

    const startTime = Date.now();

    // Handle the response from the server
    const req = http.get(`http://${hostname}`, (res) => {

        const endTime = Date.now();
        const responseTime = endTime - startTime;

        console.log(`Connection status: ${res.statusCode}`);
        console.log(`Response status: ${res.statusCode}`);
        console.log(`Response time: ${responseTime} ms`);

        // Clean up the request
        res.resume(); // Consume response data to free up memory

        res.on('error', (err) => {
            const endTime = Date.now();
            const responseTime = endTime - startTime;

            console.log(`Error connecting to ${hostname}: ${err.message}`);
            console.log(`Response time: ${responseTime} ms`);
        });
    });

    // Handle request errors
    req.on('error', (err) => {
        const responseTime = Date.now() - startTime;

        console.log(`Error connecting to ${hostname}: ${err.message}`);
        console.log(`Response time: ${responseTime} ms`);
    });

    // Set a timeout for the request (e.g., 5 seconds)
    req.setTimeout(5000, () => {
        req.destroy(); // Abort the request if it takes too long

        const responseTime = Date.now() - startTime;

        console.log(`Request to ${hostname} timed out`);
        console.log(`Response time: ${responseTime} ms`);
    });
}

//! Example usage
if (process.argv.length < 3) {
    console.log('Usage: node SpeedTest.js website1 website2 ...');
    console.log('Example: node SpeedTest.js google.com github.com');
} else {
    const websites = process.argv.slice(2);

    websites.forEach((site) => {
        pingWebsite(site);
    });
}
