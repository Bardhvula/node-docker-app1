// --- MongoDB ADDITIONS START ---
const { MongoClient } = require('mongodb');
const mongoUrl = process.env.MONGO_URL || "mongodb://mongo:27017/bardhidb";
const client = new MongoClient(mongoUrl);

async function connectToMongo() {
    try {
        await client.connect();
        console.log("Connected to MongoDB");
    } catch (err) {
        console.error("MongoDB connection error:", err);
    }
}

connectToMongo();
// --- MongoDB ADDITIONS END ---


// YOUR ORIGINAL CODE (modified to bind 0.0.0.0)
const http = require('http'); 

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello Bardhi!\n');
});

const PORT = 3000;
const HOST = '0.0.0.0';  // bind to all interfaces

server.listen(PORT, HOST, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
