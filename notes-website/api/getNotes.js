import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
let client;
let clientPromise;

if (!clientPromise) {
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

export default async function handler(req, res) {
  const { standard, subject } = req.query;

  try {
    const client = await clientPromise;
    const db = client.db("notesDB");

    const notes = await db
      .collection("notes")
      .find({ standard, subject })
      .toArray();

    res.status(200).json(notes);
  } catch (err) {
    res.status(500).json({ error: "Fetch failed" });
  }
}
