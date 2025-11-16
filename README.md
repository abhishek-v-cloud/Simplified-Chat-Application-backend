# Simplified Chat Application Server

A Node.js/Express backend API server for the Lumibyte chat application, providing session management and mock AI responses.

## Features

- **Session Management**: Create and manage chat sessions
- **Mock AI Responses**: Simulated AI responses with structured data
- **RESTful API**: Clean API endpoints for chat functionality
- **CORS Support**: Cross-origin requests enabled for frontend integration

## Tech Stack

- **Node.js**: JavaScript runtime
- **Express.js**: Web framework for API routes
- **CORS**: Cross-origin resource sharing middleware
- **UUID**: Unique identifier generation for sessions

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   Or for production:
   ```bash
   npm start
   ```

4. The server will run on [http://localhost:5000](http://localhost:5000)

### Available Scripts

- `npm run dev`: Starts the server with nodemon for development (auto-restart)
- `npm start`: Starts the server in production mode
- `npm test`: Runs tests (currently not implemented)

## API Endpoints

### Sessions

#### POST `/api/chat/start`
Creates a new chat session.

**Response:**
```json
{
  "sessionId": "uuid-string"
}
```

#### GET `/api/sessions`
Retrieves all chat sessions (summary).

**Response:**
```json
[
  {
    "id": "session-uuid",
    "title": "Chat Title"
  }
]
```

#### GET `/api/sessions/:id`
Retrieves full session details including chat history.

**Response:**
```json
{
  "id": "session-uuid",
  "title": "Chat Title",
  "history": [
    {
      "question": "User question",
      "answer": {
        "description": "Response description",
        "table": [
          {
            "column1": "value1",
            "column2": "value2"
          }
        ]
      }
    }
  ]
}
```

### Chat

#### POST `/api/chat/ask`
Sends a question and receives an AI response.

**Request Body:**
```json
{
  "sessionId": "session-uuid",
  "question": "User's question"
}
```

**Response:**
```json
{
  "description": "Response description",
  "table": [
    {
      "column1": "value1",
      "column2": "value2"
    }
  ]
}
```

## Mock Data

The server uses mock data to simulate AI responses. Current supported topics:

- **Movies**: Returns movie data with title, year, and rating
- **Books**: Returns book data with title, author, and rating
- **Default**: Generic response for unrecognized queries

### Adding New Mock Data

Edit `mockdata.js` to add new response types:

```javascript
const tables = {
  // Add new data tables here
  newtopic: [
    { Column1: "Value1", Column2: "Value2" }
  ]
};

const descriptions = {
  // Add descriptions for new topics
  newtopic: "Description for new topic"
};

function getMockResponse(question = "") {
  const q = question.toLowerCase();

  // Add new condition
  if (q.includes("newtopic")) {
    return { table: tables.newtopic, description: descriptions.newtopic };
  }

  // ... existing conditions
}
```

## Project Structure

```
server/
├── server.js          # Main server file with API routes
├── mockdata.js        # Mock data and response logic
├── package.json       # Dependencies and scripts
└── README.md          # This file
```

## Data Storage

Currently uses in-memory storage for sessions. Data is lost when the server restarts. For production use, consider:

- Database integration (MongoDB, PostgreSQL)
- Redis for session storage
- File-based persistence

## Development

### Adding New Endpoints

1. Define the route in `server.js`
2. Implement the handler function
3. Add proper error handling
4. Update this README with the new endpoint documentation

### Error Handling

The server includes basic error handling:
- 404 for non-existent sessions
- JSON error responses for invalid requests

### Testing the API

You can test endpoints using curl:

```bash
# Start a new session
curl -X POST http://localhost:5000/api/chat/start

# Ask a question
curl -X POST http://localhost:5000/api/chat/ask \
  -H "Content-Type: application/json" \
  -d '{"sessionId": "your-session-id", "question": "Tell me about movies"}'

# Get all sessions
curl http://localhost:5000/api/sessions
```

## Integration with Frontend

The server is designed to work with the Lumibyte React client. Ensure the client is configured to make requests to `http://localhost:5000`.

## Contributing

1. Follow Node.js best practices
2. Add proper error handling for new features
3. Update API documentation for new endpoints
4. Test endpoints thoroughly

## License

This project is part of the Lumibyte application.
