import cron from 'node-cron';
import ScrapLot from '../models/ScrapLot.js';

export const startReminderJob = () => {
  // Runs every 15 minutes (you can change '*/15 * * * *' to '* * * * *' for testing every minute)
  cron.schedule('*/15 * * * *', async () => {
    try {
      const now = new Date();
      const oneHourFromNow = new Date(now.getTime() + 60 * 60 * 1000);

      // Find lots scheduled in the next hour where reminder hasn't been sent
      const lots = await ScrapLot.find({
        status: 'uploaded',
        isReminderSent: false,
        scheduledPickupAt: { $gte: now, $lte: oneHourFromNow },
      });

      for (const lot of lots) {
        lot.reminders.push({
          message: `Reminder: Pickup for ${lot.scrapLotId} (${lot.material}) is scheduled within the next hour!`,
        });
        lot.isReminderSent = true;
        await lot.save();
        console.log(`🔔 Reminder generated for lot ${lot.scrapLotId}`);
      }
    } catch (err) {
      console.error('Reminder Job Error:', err);
    }
  });
  console.log('⏰ Reminder cron job started.');
};