import { MongoClient } from "mongodb";

let cachedClient = null;
let cachedDb = null;

async function connectDB() {
  if (cachedDb) return cachedDb;

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI not set");

  const client = new MongoClient(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  await client.connect();
  cachedClient = client;
  cachedDb = client.db();
  return cachedDb;
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const type = req.query.type;
    const sort = req.query.sort || "recent";
    const limit = parseInt(req.query.limit || "6", 10);
    const offset = parseInt(req.query.offset || "0", 10);

    const db = await connectDB();
    const collection = db.collection("submissions");

    const match = { approved: true };
    if (type === "spotify" || type === "youtube") match.type = type;

    if (sort === "random") {
      const pipeline = [
        { $match: match },
        { $sample: { size: limit } },
      ];
      const docs = await collection.aggregate(pipeline).toArray();

      return res.status(200).json(
        docs.map((d) => ({ ...d, createdAt: d.createdAt }))
      );
    }

    const docs = await collection
      .find(match)
      .sort({ createdAt: -1 })
      .skip(offset)
      .limit(limit)
      .toArray();

    return res.status(200).json(
      docs.map((d) => ({ ...d, createdAt: d.createdAt }))
    );
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}
