import clientPromise from "../../../lib/mongodb";

export default async function handler(req, res) {
  const { id } = req.query;

  try {
    const client = await clientPromise;
    const db = client.db("raw");
    const collection = db.collection("scripts");

    const script = await collection.findOne({ id });

    if (!script) return res.status(404).send("Not found");

    // USER-AGENT CHECK
    const ua = req.headers["user-agent"]?.toLowerCase() || "";
    const isRoblox = ua.includes("roblox");

    // ALLOW ONLY ROBLOX
    if (!isRoblox) {
      return res
        .status(200)
        .send("ANO SKID PA?\nMade By sev.");
    }

    // ROBLOX RAW OUTPUT (with watermark)
    const output = `-- Made By sev.\n${script.code}`;

    res.setHeader("Content-Type", "text/plain");
    return res.status(200).send(output);

  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
}
