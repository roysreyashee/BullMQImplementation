import express from "express";

// import the BullMQ email queue instance from the queue module
import { emailQueue } from "./queue.js"

const app = express()

// middleware to parse incoming JSON request bodies
app.use(express.json());

app.post("/welcome", async (req, res) => {
    // add a new job to the email queue with a named job type
    const job = emailQueue.add(
        "send-welcome-email",
        {
            to: req.body.to,
            name: req.body.name || "Leaner",
        },
        {
            attempts: 3,
            backoff: {
                type: "exponential",
                delay: 1000,
            }
        }
    )

    // respond immediately after enqueueing the job
    res.status(202).json({ message: "Welcome email queued", jobId: (await job).id })
})

// start the Express server on port 3000
app.listen(3000, () => {
    console.log('Server running on port http://localhost:3000')
})