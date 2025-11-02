import express from "express";
import cors from "cors";
import webpush from "web-push";

const app = express();
app.use(cors());
app.use(express.json());

// Generate your own keys (run once using web-push.generateVAPIDKeys())
const vapidKeys = {
  publicKey: "BIxPvLEpVuhJRfIzAU2cZ6hB6gF7zH4Ar1xv5Zzdpop4Y1oHnwMIhGZYpYNFc0jEZasTdN_CAjT9FvWeqpYOU_o",
  privateKey: "ttgI0xgmwomojV4jcfvicNY4Ct_0Ebbqn_pTjghLSTQ",
};

webpush.setVapidDetails(
  "mailto:example@yourdomain.com",
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

// Store subscriptions in memory (you can use a DB)
let subscriptions = [];

// Subscribe endpoint
app.post("/api/push/subscribe", (req, res) => {
  const subscription = req.body;
  subscriptions.push(subscription);
  console.log("✅ New subscription received:", subscription.endpoint);
  res.status(201).json({});
});

// Send to all subscribers
app.post("/api/push/sendAll", async (req, res) => {
  const { title, body, url, icon } = req.body;
  const payload = JSON.stringify({ title, body, url, icon });

  const results = await Promise.allSettled(
    subscriptions.map(sub =>
      webpush.sendNotification(sub, payload).catch(err => {
        console.error("❌ Push failed:", err);
      })
    )
  );

  res.status(200).send("Notifications sent!");
});

app.listen(8081, () => console.log("🚀 Server running on http://localhost:8081"));
