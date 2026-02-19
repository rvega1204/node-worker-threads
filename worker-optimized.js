/**
 * Optimized worker thread script that performs a portion of a heavy computation.
 * The workload is divided based on the number of threads provided in workerData.
 */

const { parentPort, workerData } = require("worker_threads");

let result = 0;

// Perform a fraction of the heavy computation (10 billion / thread_count)
for (let i = 0; i < 10000000000 / workerData.thread_count; i++) {
  result++;
}

// Send the partial result back to the main thread
parentPort.postMessage(result);
