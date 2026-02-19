/**
 * Simple Express server demonstrating blocking vs non-blocking routes
 * using Worker Threads.
 *
 * - /non-blocking: responds immediately without heavy computation
 * - /blocking: delegates work to a separate thread (worker.js)
 */

const express = require("express");
const { Worker } = require("worker_threads");

const app = express();
const port = process.env.PORT || 3000;

/**
 * Non-blocking route
 * ------------------
 * This route responds immediately without performing any heavy computation.
 * It demonstrates how a typical Express route works in a non-blocking way.
 */
app.get("/non-blocking", (req, res) => {
  res.status(200).send("This page is non-blocking.");
});

/**
 * Blocking route using Worker Threads
 * -----------------------------------
 * Instead of blocking the main event loop with heavy computation,
 * this route spawns a worker thread to handle the task in `worker.js`.
 *
 * - The worker sends back a message when computation is complete.
 * - If an error occurs inside the worker, it is caught and returned.
 */
app.get("/blocking", (req, res) => {
  // Create a new worker thread that runs worker.js
  const worker = new Worker("./worker.js");

  // Listen for messages from the worker (successful result)
  worker.on("message", (data) => {
    res.status(200).send(`Result is ${data}`);
  });

  // Listen for errors from the worker
  worker.on("error", (err) => {
    res.status(400).send(`An error occurred: ${err}`);
  });
});

/**
 * Start the server
 * ----------------
 * The app listens on the specified port (default: 3000).
 */
app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
