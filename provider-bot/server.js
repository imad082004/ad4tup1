const express = require('express');
const { startBot } = require('./bot');

const app = express();
const port = 3000;

// Parse URL-encoded bodies and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.post('/api/v2', async (req, res) => {
  const { action, link, quantity } = req.body;
  
  console.log(`[API] Received action: ${action}`);
  
  if (action === 'add') {
    if (!link) {
      return res.status(400).json({ error: "Link must be provided" });
    }
    
    console.log(`[API] Order received for link: ${link}, quantity: ${quantity}`);
    
    // Return success response immediately to the panel (ad4tube)
    const orderId = Math.floor(Math.random() * 1000000);
    res.json({ order: orderId });
    
    // Start the bot worker in the background
    try {
      await startBot(link);
      console.log(`[Worker] Successfully completed job for ${link}`);
    } catch (error) {
      console.error(`[Worker] Failed job for ${link}:`, error);
    }
    
  } else if (action === 'services') {
    // Dummy services list
    res.json([
      { service: 1, name: "Instagram Followers [Test]", rate: "0.50", min: 10, max: 1000 }
    ]);
  } else {
    res.status(400).json({ error: "Invalid action" });
  }
});

app.listen(port, () => {
  console.log(`[Provider Server] Running on http://localhost:${port}`);
  console.log(`[Provider Server] Listening for SMM Panel API requests on /api/v2`);
});
