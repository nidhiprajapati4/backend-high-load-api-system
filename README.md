# High Load API System

This project is a simple high-load backend system built using Node.js, Express, and MongoDB.
The main purpose of this project is to demonstrate how background job processing, rate limiting, monitoring, and failover handling work in a scalable API architecture.

## Features

* REST API using Express.js
* MongoDB database integration
* Background job processing using custom queue logic
* Retry handling for failed jobs
* Rate limiting for API protection
* Health monitoring APIs
* Logging support
* Simple scalable project structure


## Tech Stack
* Node.js
* Express.js
* MongoDB
* Mongoose
* Morgan
* Winston

## Project Structure
```bash
src/
 ├── controllers/
 ├── models/
 ├── queues/
 ├── routes/
 ├── workers/
 ├── utils/
 └── logs/
```


## Installation
Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

## Environment Variables
Create a `.env` file in the root folder.

```env
PORT=5000
MONGO_URI=mongodb_connection_string
```


## Run the Project
Start backend server:

```bash
npm run dev
```

Start worker process:

```bash
npm run worker
```

## API Endpoints

### Create Order
POST `/api/orders`

Request Body:

```json
{
  "userId": "101",
  "productId": "5001"
}
```


### Queue Status
GET `/queue-status`


### Health Check
GET `/health`

## How It Works
1. User sends API request
2. Request is added into queue
3. Worker processes jobs in background
4. Data gets stored into MongoDB
5. Failed jobs retry automatically

## Rate Limiting
The API uses request rate limiting to prevent server abuse and handle high traffic safely.

## Monitoring
Health check and queue monitoring APIs are added to track system status.

