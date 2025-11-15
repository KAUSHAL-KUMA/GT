# Frontend Setup Instructions

## Prerequisites
- Node.js (v16 or higher)
- Backend server running on port 2000

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies (if not already installed):
```bash
npm install
```

## Configuration

1. Create a `.env` file in the frontend directory (optional):
```bash
VITE_API_BASE_URL=http://localhost:2000
```

If you don't create a `.env` file, it will default to `http://localhost:2000`.

2. Make sure your backend `.env` file has the frontend URL configured:
```bash
FRONTEND_URL=http://localhost:5173
```

The default Vite dev server runs on port 5173. If your frontend runs on a different port, update the backend `.env` accordingly.

## Running the Frontend

Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` (or the port shown in the terminal).

## Features

- ✅ View all airplanes in a beautiful card layout
- ✅ Filter airplanes by status (active, maintenance, inactive, retired)
- ✅ Create new airplanes with form validation
- ✅ Edit existing airplanes
- ✅ Delete airplanes with confirmation
- ✅ Real-time status updates
- ✅ Responsive design for mobile and desktop
- ✅ Error handling and success messages

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── AirplaneCard.jsx      # Individual airplane card component
│   │   ├── AirplaneForm.jsx      # Form for creating/editing airplanes
│   │   └── AirplaneList.jsx      # List view with filtering
│   ├── services/
│   │   └── airplaneService.js    # API service layer
│   ├── App.jsx                   # Main application component
│   ├── App.css                   # Application styles
│   └── main.jsx                  # Entry point
└── package.json
```

## Backend Requirements

Ensure your backend server is running and accessible at `http://localhost:2000`. The backend should have:

- CORS enabled for the frontend URL
- API endpoints at `/api/airplanes`
- MongoDB database connected

## Troubleshooting

1. **CORS Errors**: Make sure the backend `.env` has the correct `FRONTEND_URL` set to your frontend URL (default: `http://localhost:5173`)

2. **Connection Errors**: Verify the backend server is running on port 2000

3. **API Errors**: Check the browser console for detailed error messages

## Build for Production

To create a production build:
```bash
npm run build
```

The build files will be in the `dist` directory.

