const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// This is your secret password for the handshake.
// IMPORTANT: This must match exactly what you type in the Meta Dashboard.
const VERIFY_TOKEN = "adobe_express_secret_123"; 

const PORT = process.env.PORT || 3000;

// Root route just to check if server is alive
app.get("/", (req, res) => {
  res.send("WhatsApp Webhook Server is Running!");
});

// 1. Verification Endpoint (GET)
// Meta calls this URL to verify your server ownership
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  // Check if the token matches your secret
  if (mode && token === VERIFY_TOKEN) {
    console.log("WEBHOOK_VERIFIED");
    // Respond with ONLY the challenge token
    res.status(200).send(challenge);
  } else {
    // Responds with '403 Forbidden' if tokens do not match
    res.sendStatus(403);
  }
});

// 2. Message Handler (POST)
// This is where incoming WhatsApp messages will arrive
app.post("/webhook", (req, res) => {
  const body = req.body;

  console.log("Incoming webhook payload:", JSON.stringify(body, null, 2));

  if (body.object === 'whatsapp_business_account') {
      // Respond to Meta immediately to confirm receipt
      res.status(200).send("EVENT_RECEIVED");
  } else {
      res.sendStatus(404);
  }
});

app.listen(PORT, () => console.log(`Server is listening on port ${PORT}`));