const mongoose = require('mongoose');

const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Database connected successfully');
    } catch (error) {
        console.log('Failed to connect Server',error);
    }
}

module.exports = connectDB