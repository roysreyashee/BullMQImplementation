// Import Worker class from bullmq library for processing jobs from queues
import { Worker } from "bullmq";
// Import Redis connection configuration from queue module
import { connection } from './queue.js';

// Create a new Worker instance to process jobs from the "emails" queue
const worker = new Worker(
    "emails",
    // Job processor function that handles each email job asynchronously
    async(job) => {
        // Log job details when processing starts
        console.log("Processing email job...", job.id, job.name,job.data);
        // Simulate email processing delay of 1500ms
        (await new Promise((resolve) => setTimeout(resolve, 1500)))
        // Log completion message after processing finishes
        console.log("Email job completed!", job.id, job.name, job.data)
    },
    {connection}
)

// Event listener for successfully completed jobs
worker.on("completed", (job) => {
    console.log("Job completed", job.id, job.name, job.data);

})

// Event listener for failed jobs
worker.on("failed", (job, err) => {
    console.log("Job failed!", job.id, job.name, job.data, err);
})