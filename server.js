const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static("public"));

// ---- CONFIG ----
const API_KEY = "YOUR_TESTNET_API_KEY"; // replace with your LNbits Testnet key
const BASE_URL = "https://legend.lnbits.com/api/v1/payments"; // same endpoint for Testnet

// Create Lightning invoice
app.post("/create-invoice", async (req, res) => {
  const { amount } = req.body;

  try {
    const response = await axios.post(
      BASE_URL,
      {
        out: false,
        amount: amount,
        memo: "Paywall access (Testnet)"
      },
      { headers: { "X-Api-Key": API_KEY } }
    );

    res.json({
      payment_request: response.data.payment_request,
      checking_id: response.data.checking_id
    });
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

// Check payment status
app.get("/check-payment/:id", async (req, res) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/${req.params.id}`,
      { headers: { "X-Api-Key": API_KEY } }
    );

    res.json({ paid: response.data.paid });
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

// Start server
app.listen(3000, () => console.log("Server running on port 3000"));