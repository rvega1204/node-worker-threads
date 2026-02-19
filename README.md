# Node.js Worker Threads Demo

This project demonstrates how to handle CPU-intensive tasks in Node.js using **Worker Threads** to prevent blocking the main event loop.

## Overview

In standard Node.js applications, heavy computations can block the single-threaded event loop, making the server unresponsive to other requests. This project provides:

1.  A standard single-threaded implementation (for comparison).
2.  An optimized multi-threaded implementation using 4 worker threads to parallelize a loop of 10 billion operations.

## Project Structure

- `index-optimized.js`: The main Express server using worker threads.
- `worker-optimized.js`: The worker script that performs a portion of the task.
- `index.test.js`: Integration tests using Jest and Supertest.

## Getting Started

### Prerequisites

- Node.js installed.
- npm installed.

### Installation

```bash
npm install
```

### Running the Server

```bash
npm run dev
```

The server will start on `http://localhost:3000`.

### API Endpoints

- **GET `/non-blocking`**: A quick response that demonstrates the server remains responsive.
- **GET `/blocking`**: Performs a heavy computation (10 billion increments) split across 4 threads.

## Testing

The project includes integration tests to verify the routes:

```bash
npm test
```

## How it Works

The optimized route (`/blocking`) divides a massive loop into smaller chunks based on `THREAD_COUNT` (default: 4). Each chunk is processed by a separate `Worker` thread. The main thread aggregates the results using `Promise.all()` and returns the total sum.

## Useful Links

- [Node.js Worker Threads Documentation](https://nodejs.org/api/worker_threads.html)
- [Better performance with worker threads](https://nodejs.org/en/learn/asynchronous-work/multi-threaded-computation)
- [Express with Worker Threads Example](https://github.com/expressjs/express/tree/master/examples/worker-threads)

## License

This project is licensed under the MIT License - Ricardo Vega 2026.
