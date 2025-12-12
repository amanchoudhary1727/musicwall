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
  const db = await connectDB();
  const collection = db.collection("submissions");

  if (req.method === "GET") {
    try {
      const type = req.query.type;
      const sort = req.query.sort || "recent";
      const limit = parseInt(req.query.limit || "6", 10);
      const offset = parseInt(req.query.offset || "0", 10);

      const match = { approved: true };
      if (type === "spotify" || type === "youtube") match.type = type;

      if (sort === "random") {
        const pipeline = [
          { $match: match },
          { $sample: { size: limit } },
        ];
        const docs = await collection.aggregate(pipeline).toArray();
        return res.status(200).json(docs.map((d) => ({ ...d, createdAt: d.createdAt })));
      }

      const docs = await collection
        .find(match)
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .toArray();

      return res.status(200).json(docs.map((d) => ({ ...d, createdAt: d.createdAt })));
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Server error" });
    }
  } else if (req.method === "POST") {
    try {
      const { type, url, note } = req.body || {};
      if (!type || !url) return res.status(400).json({ error: "Missing type or url" });
      if (!["spotify", "youtube"].includes(type)) return res.status(400).json({ error: "Invalid type" });

      // URL validation
      if (type === "spotify") {
        if (!/^https:\/\/open\.spotify\.com\/track\/[a-zA-Z0-9]+/.test(url)) {
          return res.status(400).json({ error: "Invalid Spotify URL" });
        }
      } else {
        if (!/^(https:\/\/(www\.)?youtube\.com\/watch\?v=|https:\/\/youtu\.be\/)[a-zA-Z0-9_-]+/.test(url)) {
          return res.status(400).json({ error: "Invalid YouTube URL" });
        }
      }

      const doc = {
        type,
        url,
        note: note || "",
        title: "",
        thumbnail: "",
        createdAt: new Date(),
        likes: 0,
        approved: false,
      };

      const result = await collection.insertOne(doc);
      const inserted = await collection.findOne({ _id: result.insertedId });

      return res.status(201).json(inserted);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Server error" });
    }
  } else {
    return res.status(405).json({ error: "Method not allowed" });
  }
}
