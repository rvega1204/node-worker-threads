/**
 * Worker thread script for performing a heavy CPU-intensive computation.
 */

const { parentPort } = require("worker_threads");

let result = 0;

// Perform a heavy computation (looping 10 billion times)
for (let i = 0; i < 10000000000; i++) {
  result++;
}

// Send the final result back to the main thread
parentPort.postMessage(result);
