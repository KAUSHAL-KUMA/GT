import mongoose from 'mongoose';

const airplaneSchema = new mongoose.Schema({
    model: {
        type: String,
        required: [true, 'Airplane model is required'],
        trim: true
    },
    manufacturer: {
        type: String,
        required: [true, 'Manufacturer is required'],
        trim: true
    },
    registrationNumber: {
        type: String,
        required: [true, 'Registration number is required'],
        unique: true,
        trim: true,
        uppercase: true
    },
    capacity: {
        type: Number,
        required: [true, 'Capacity is required'],
        min: [1, 'Capacity must be at least 1']
    },
    status: {
        type: String,
        enum: ['active', 'maintenance', 'retired', 'inactive'],
        default: 'active'
    },
    yearOfManufacture: {
        type: Number,
        required: [true, 'Year of manufacture is required'],
        min: [1900, 'Year must be after 1900'],
        max: [new Date().getFullYear() + 1, 'Year cannot be in the future']
    },
    currentLocation: {
        type: String,
        trim: true
    },
    totalFlightHours: {
        type: Number,
        default: 0,
        min: [0, 'Flight hours cannot be negative']
    }
}, {
    timestamps: true
});

const Airplane = mongoose.model('Airplane', airplaneSchema);

export default Airplane;

