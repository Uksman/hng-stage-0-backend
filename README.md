# HNG Stage 0 Backend: Name Classification API

This is a backend REST API developed for the HNG Stage 0 task. It is built with Node.js, Express, and TypeScript. The service integrates with the [Genderize API](https://genderize.io/) to predict the inferred gender of a specified name and determines a confidence level based on predefined heuristics.

## Features
- **Name Classification**: Predicts gender based on a name query.
- **Confidence Scoring**: Computes an `is_confident` flag indicating whether the API's returned prediction has high confidence (probability >= 70% and sample size >= 100).
- **Graceful Error Handling**: Captures validations for missing/invalid parameters and network failures.
- **Modern Stack**: Developed using Node.js, Express, TypeScript, and Axios.

## Prerequisites
- Node.js (v18+ recommended)
- `yarn` or `npm` package manager

## Getting Started

1. **Install Dependencies:**
   ```bash
   yarn install
   ```

2. **Run in Development Mode:**
   ```bash
   yarn dev
   ```
   *The server will start at `http://localhost:3000` by default and watches for file changes.*

3. **Build and Run for Production:**
   ```bash
   yarn build
   yarn start
   ```

## API Documentation

### Classify Name
Predicts the gender of a given name.

- **URL**: `/api/classify`
- **Method**: `GET`
- **Query Parameters**:
  - `name` (required, string): The name you want to classify.

### Example Request
```http
GET /api/classify?name=peter
```

### Example Success Response (200 OK)
```json
{
  "status": "success",
  "data": {
    "name": "peter",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 12056,
    "is_confident": true,
    "processed_at": "2026-04-13T12:00:00.000Z"
  }
}
```

### Error Responses
- `400 Bad Request` - Missing or empty name parameter, or no prediction available for the provided name.
- `422 Unprocessable Entity` - Name passed is not a string.
- `502 Bad Gateway` - Upstream failure communicating with Genderize API.
