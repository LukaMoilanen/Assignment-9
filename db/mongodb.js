import { MongoClient } from 'mongodb';
import "dotenv/config"

const url = process.env.MONGO_URI || "mongodb://localhost:27017";
const client = new MongoClient(url);

const db = client.db(process.env.DB_NAME);

export default Object.freeze({
    pool: db,
    client: client
});