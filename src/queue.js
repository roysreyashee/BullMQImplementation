// Import the Queue class from bullmq to create and manage job queues
import { Queue } from "bullmq";

// Redis connection configuration used by BullMQ
// host: Redis server hostname
// port: Redis server port (as a string here, but Redis accepts numbers too)
export const connection = {
    host: "localhost",
    port: "6379"
}

// Create a queue named 'emails' that will be used to add and process email jobs
export const emailQueue = new Queue('emails', { connection })

// Export the queue and connection so other modules can add jobs or reuse the connection
