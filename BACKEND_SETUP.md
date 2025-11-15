# Backend Setup Instructions

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

## Configuration

1. Create a `.env` file in the backend directory:
```bash
PORT=2000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MONGO_URL=mongodb://localhost:27017/airplane-db
```

**For MongoDB Atlas:**
```bash
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/airplane-db?retryWrites=true&w=majority
```

## Running the Backend

Start the development server:
```bash
npm start
```

Or if you have nodemon installed globally:
```bash
nodemon server.js
```

The server will run on `http://localhost:2000` (or the port specified in `.env`).

## API Endpoints

### Health Check
- `GET /health` - Check if server is running

### Airplanes
- `GET /api/airplanes` - Get all airplanes
- `GET /api/airplanes/:id` - Get airplane by ID
- `GET /api/airplanes/status/:status` - Get airplanes by status
- `POST /api/airplanes` - Create a new airplane
- `PUT /api/airplanes/:id` - Update an airplane
- `DELETE /api/airplanes/:id` - Delete an airplane

## CORS Configuration

The backend is configured to allow requests from:
- `http://localhost:5173` (default Vite dev server)
- `http://localhost:3000` (alternative React dev server)
- The URL specified in `FRONTEND_URL` environment variable

In development mode, all origins are allowed for easier testing.

## Troubleshooting

### 1. CORS Errors
- Make sure `FRONTEND_URL` in `.env` matches your frontend URL
- In development, all origins are allowed by default

### 2. Database Connection Errors
- Ensure MongoDB is running (if using local MongoDB)
- Check your `MONGO_URL` in `.env` file
- For MongoDB Atlas, verify your connection string and network access settings

### 3. Port Already in Use
- Change the `PORT` in `.env` file
- Or kill the process using port 2000:
  ```bash
  # macOS/Linux
  lsof -ti:2000 | xargs kill
  
  # Windows
  netstat -ano | findstr :2000
  taskkill /PID <PID> /F
  ```

### 4. Module Not Found Errors
- Run `npm install` to install all dependencies
- Check that you're using Node.js v16 or higher

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `2000` |
| `NODE_ENV` | Environment (development/production) | `development` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:5173` |
| `MONGO_URL` | MongoDB connection string | Required |

## Testing the API

You can test the API using:
- Browser: Visit `http://localhost:2000/health`
- curl: `curl http://localhost:2000/health`
- Postman or any API client
- Frontend application

## Project Structure

```
backend/
├── cotroller/
│   └── airplaneController.js    # Airplane controller logic
├── db/
│   └── database.js              # Database connection
├── model/
│   └── Airplane.js              # Airplane Mongoose model
├── route/
│   └── airplaneRoutes.js        # Airplane routes
├── server.js                    # Main server file
└── package.json
```

