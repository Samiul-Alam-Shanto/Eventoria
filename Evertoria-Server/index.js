const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // await client.connect(); //

    const db = client.db("eventoria_db");
    const usersCollection = db.collection("users");
    const eventsCollection = db.collection("events");

    // --- AUTH ROUTES ---

    // Register User
    app.post("/register", async (req, res) => {
      const { name, email, password, photoURL } = req.body;

      const existingUser = await usersCollection.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = {
        name,
        email,
        password: hashedPassword,
        photoURL: photoURL || "",
        createdAt: new Date(),
      };

      const result = await usersCollection.insertOne(newUser);
      res.send(result);
    });

    // Login User
    app.post("/login", async (req, res) => {
      const { email, password } = req.body;

      const user = await usersCollection.findOne({ email });

      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      const { password: _, ...userInfo } = user;
      res.send(userInfo);
    });

    // Get Events (Supports Search AND Organizer filter)
    app.get("/events", async (req, res) => {
      try {
        const { search, organizer } = req.query;
        let query = {};
        if (search) {
          query.title = { $regex: search, $options: "i" };
        }
        if (organizer) {
          query.organizer = organizer;
        }

        const events = await eventsCollection
          .find(query)
          .sort({ createdAt: -1 })
          .toArray();

        res.status(200).json(events);
      } catch (error) {
        res.status(500).json({
          message: "Error fetching events",
          error: error.message,
        });
      }
    });

    // Get Single Event
    app.get("/events/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await eventsCollection.findOne(query);
      res.send(result);
    });

    // Add Event
    app.post("/events", async (req, res) => {
      const eventData = req.body;
      const newEvent = {
        ...eventData,
        price: parseFloat(eventData.price),
        createdAt: new Date(),
      };
      const result = await eventsCollection.insertOne(newEvent);
      res.send(result);
    });

    // Delete Event
    app.delete("/events/:id", async (req, res) => {
      const id = req.params.id;
      const { email } = req.body;
      if (!email) {
        return res
          .status(400)
          .json({ message: "Email required for verification" });
      }
      const query = { _id: new ObjectId(id) };
      const event = await eventsCollection.findOne(query);
      if (!event) {
        return res.status(404).json({ message: "Event not found" });
      }
      if (event.organizer !== email) {
        return res
          .status(403)
          .json({ message: "Forbidden: You cannot delete this event" });
      }
      const result = await eventsCollection.deleteOne(query);
      res.send(result);
    });
    // await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // await client.close();
  }
}

run().catch(console.dir);

// Root Route
app.get("/", (req, res) => {
  res.send("Eventoria Backend is Running");
});

app.listen(port, () => {
  console.log(`Eventoria Server is running on port ${port}`);
});
