import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
let client;
let clientPromise;

if (!clientPromise) {
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const client = await clientPromise;
    const db = client.db("notesDB");

    const data = req.body;

    await db.collection("notes").insertOne({
      ...data,
      createdAt: new Date()
    });

    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "DB error" });
  }
}
