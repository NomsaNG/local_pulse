import express from 'express';
import cors from 'cors';
import eventsRouter from './routes/events.js';
import cron from 'node-cron';
import { scrapeEvents } from './services/scraperService.js';
import mongoose from 'mongoose';

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/localpulse', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

mongoose.connection.on('connected', () => {
  console.log('MongoDB connected');
});

app.use('/api/events', eventsRouter);

// Schedule scraping every hour
cron.schedule('0 * * * *', async () => {
  console.log('Running scheduled event scraping...');
  try {
    const events = await scrapeEvents();
    // TODO: Save events to database
    console.log('Scraped events:', events.length);
  } catch (err) {
    console.error('Scraping error:', err);
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
