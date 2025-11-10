const express = require('express')
const { MongoClient } = require('mongodb');
const bodyparser = require('body-parser')
// const cors = require('cors')
require('dotenv').config()

const url = process.env.MONGO_URI;
const dbName = process.env.DB_NAME;
const app = express()
const port = 3000

app.use(bodyparser.json())
// app.use(cors())

async function startServer() {
    const client = new MongoClient(url);
    await client.connect();
    console.log('Connected to MongoDB');

    // Routes
    app.get('/', async (req, res) => {
        const db = client.db(dbName);
        const collection = db.collection('passwords');
        const findResult = await collection.find({}).toArray();
        res.json(findResult);
    });

    app.post('/', async (req, res) => {
        const password = req.body;
        const db = client.db(dbName);
        const collection = db.collection('passwords');
        const result = await collection.insertOne(password);
        res.send({ success: true, result });
    });

    app.delete('/', async (req, res) => {
        const password = req.body;
        const db = client.db(dbName);
        const collection = db.collection('passwords');
        const result = await collection.deleteOne(password);
        res.send({ success: true, result });
    });

    app.listen(port, () => {
        console.log(`App listening at http://localhost:${port}`);
    });
}

startServer().catch(console.error);
