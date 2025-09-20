import cron from "node-cron";
import { User } from "../models/userModel.js";

export const removeUnverifiedAccounts = () => {
  // Schedule to run every 30 minutes
  cron.schedule("*/30 * * * *", async () => {
    try {
      console.log(
        "Running scheduled job: Removing old, unverified accounts..."
      );

      const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);

      const result = await User.deleteMany({
        accountVerified: false,
        createdAt: { $lt: thirtyMinutesAgo },
      });

      if (result.deletedCount > 0) {
        console.log(
          `Successfully removed ${result.deletedCount} unverified account(s).`
        );
      } else {
        console.log("No unverified accounts needed cleanup.");
      }
    } catch (error) {
      console.error("Error during unverified account cleanup:", error);
    }
  });
};
