import clientPromise from "../../lib/mongodb";
import crypto from "crypto";

export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).send("Only POST allowed");

  try {
    const client = await clientPromise;
    const db = client.db("raw");
    const collection = db.collection("scripts");

    const { code } = req.body;
    if (!code) return res.status(400).json({ error: "No script provided" });

    const id = crypto.randomBytes(4).toString("hex");

    await collection.insertOne({
      id,
      code,
      createdAt: new Date(),
    });

    return res.status(200).json({ id });
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
}
