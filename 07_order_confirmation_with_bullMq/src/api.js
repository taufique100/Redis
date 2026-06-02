import express from "express";
import { emailQueue } from "./queue.js";

const app = express();
app.use(express.json());

app.post("/welcome-email", (req, res) => {
  const { email } = req.body;
  const job = emailQueue.add(
    "sendWelcomeEmail",
    {
      to: req.body.to,
      name: req.body.name
        ? `Hello ${req.body.name}, welcome to our service!`
        : "Welcome to our service!",
    },
    {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 1000,
      },
    },
  );
  res
    .status(200)
    .json({ message: "Welcome email job added to the queue.", jobId: job.id });
});

app.linten(3000, () => {
  console.log("API is running on http://localhost:3000");
});
