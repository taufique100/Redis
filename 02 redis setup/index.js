import express from 'express';
import Redis from 'ioredis';
import mongoose from 'mongoose';

const app = express();

// Connect to Redis
const redis = new Redis(
    process.env.REDIS_URL || 'redis://localhost:6379'
);

app.get('/redis', async(req,res)=>{
    const reply = await redis.ping();
    res.json({ redis: reply });
})

app.get('/mongo', async(req,res)=>{
    try {
        await mongoose.connect(process.env.MONGO_URL || 'mongodb://localhost:27017/redis_mongodb');
        res.json({ mongo: 'Connected', database: mongoose.connection.name });
    } catch (error) {
        res.status(500).json({ mongo: 'Connection Failed', error: error.message });
    }
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});