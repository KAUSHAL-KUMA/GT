import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './db/database.js'
import airplaneRoutes from './route/airplaneRoutes.js'

dotenv.config()

const app = express();

// CORS configuration
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
const isDevelopment = process.env.NODE_ENV !== 'production';

// In development, allow all origins for easier testing
// In production, only allow specific frontend URL
const corsOptions = isDevelopment
    ? {
        origin: true, // Allow all origins in development
        methods: ['POST', 'GET', 'PUT', 'DELETE', 'OPTIONS'],
        credentials: true,
        allowedHeaders: ['Content-Type', 'Authorization']
    }
    : {
        origin: frontendUrl,
        methods: ['POST', 'GET', 'PUT', 'DELETE', 'OPTIONS'],
        credentials: true,
        allowedHeaders: ['Content-Type', 'Authorization']
    };

app.use(cors(corsOptions));

app.use(express.json());

// Connect to database
connectDB();

//app.get('/',(req,res) =>{
    //res.send('api working .....')
//})

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Routes
app.use('/api/airplanes', airplaneRoutes);

// 404 handler (must come after all routes)
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.originalUrl
    });
});

// Error handling middleware (must come last, with 4 parameters)
app.use((err, req, res, next) => {
    console.error('Error:', err);
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal server error',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
});

const port = process.env.PORT || 2000;

app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
    console.log(`📡 Frontend URL: ${frontendUrl}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});