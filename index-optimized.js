/**
 * Optimized Express server demonstrating the use of Worker Threads
 * for heavy CPU-intensive tasks.
 */

const express = require("express");
const { Worker } = require("worker_threads");

const app = express();
const port = process.env.PORT || 3000;

/**
 * Total number of threads to be used for the heavy computation.
 */
const THREAD_COUNT = 4;

/**
 * Creates a new worker thread to perform a portion of the heavy computation.
 *
 * @returns {Promise<number>} A promise that resolves with the result from the worker.
 */
function createWorker() {
  return new Promise((resolve, reject) => {
    const worker = new Worker("./worker-optimized.js", {
      workerData: {
        thread_count: THREAD_COUNT,
      },
    });

    // Handle the message sent back from the worker
    worker.on("message", (data) => {
      resolve(data);
    });

    // Handle any errors that might occur within the worker
    worker.on("error", (err) => {
      reject(`An Error occured : ${err}`);
    });
  });
}

/**
 * Non-blocking route to demonstrate server responsiveness.
 */
app.get("/non-blocking", (req, res) => {
  res.status(200).send("This page is non-blocking.");
});

/**
 * Blocking route that performs a heavy computation using multiple worker threads.
 * The task is split among THREAD_COUNT workers to run in parallel.
 */
app.get("/blocking", async (req, res) => {
  const workerPromise = [];

  // Create multiple workers to parallelize the work
  for (let i = 0; i < THREAD_COUNT; i++) {
    workerPromise.push(createWorker());
  }

  // Wait for all workers to finish their portion of the task
  const threadResults = await Promise.all(workerPromise);

  // Combine the results from all threads
  const total =
    threadResults[0] + threadResults[1] + threadResults[2] + threadResults[3];

  res.status(200).send(`Result is ${total}`);
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`App listening on port ${port}`);
  });
}

module.exports = app;
