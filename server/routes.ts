import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import path from "path";
import fs from "fs";
import { storage } from "./storage";
import { insertOrderSchema } from "@shared/schema";

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG, JPG and PNG files are allowed'));
    }
  }
});

// Discord webhook URL
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1406133539992506398/tOHFo3_raBARGYPzT9xITJqzfOWL9tx9UBOgScflwQxeYs3LJsYtt9zOz3BYvBTUlr1A";

async function sendOrderToDiscord(orderData: any, screenshotPath?: string) {
  try {
    const formData = new FormData();
    
    const embed = {
      title: "🎮 New Order Received!",
      color: 0x00BFFF, // Electric blue
      fields: [
        { name: "Product", value: orderData.productName, inline: true },
        { name: "Duration", value: orderData.duration, inline: true },
        { name: "Price", value: `₹${orderData.price}`, inline: true },
        { name: "Customer Name", value: orderData.customerName, inline: true },
        { name: "Phone", value: orderData.customerPhone, inline: true },
        { name: "Email", value: orderData.customerEmail, inline: true },
      ],
      timestamp: new Date().toISOString(),
      footer: {
        text: "AZRON Cheats Order System"
      }
    };

    formData.append('payload_json', JSON.stringify({
      embeds: [embed]
    }));

    // Attach screenshot if provided
    if (screenshotPath && fs.existsSync(screenshotPath)) {
      const fileBuffer = fs.readFileSync(screenshotPath);
      const blob = new Blob([fileBuffer], { type: 'image/png' });
      formData.append('files[0]', blob, 'payment_screenshot.png');
    }

    const response = await fetch(DISCORD_WEBHOOK_URL, {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      console.error('Failed to send to Discord:', response.statusText);
    }
  } catch (error) {
    console.error('Error sending to Discord:', error);
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve QR code images
  app.get('/api/qr/:filename', (req, res) => {
    const filename = req.params.filename;
    const qrPath = path.join(process.cwd(), 'server', 'qr-codes', filename);
    
    if (fs.existsSync(qrPath)) {
      res.sendFile(qrPath);
    } else {
      // Return a default QR code placeholder
      res.status(404).json({ error: 'QR code not found' });
    }
  });

  // Create order endpoint
  app.post('/api/orders', upload.single('paymentScreenshot'), async (req, res) => {
    try {
      const orderData = {
        productName: req.body.productName,
        duration: req.body.duration,
        price: parseInt(req.body.price),
        customerName: req.body.customerName,
        customerPhone: req.body.customerPhone,
        customerEmail: req.body.customerEmail,
        paymentScreenshot: req.file?.path || null
      };

      // Validate the order data
      const validatedOrder = insertOrderSchema.parse(orderData);

      // Store the order
      const createdOrder = await storage.createOrder(validatedOrder);

      // Send to Discord webhook
      await sendOrderToDiscord(orderData, req.file?.path);

      res.json({ 
        success: true, 
        orderId: createdOrder.id,
        message: "Order submitted successfully" 
      });

    } catch (error) {
      console.error('Order creation error:', error);
      
      if (error instanceof Error && error.message.includes('validation')) {
        res.status(400).json({ 
          error: 'Invalid order data', 
          details: error.message 
        });
      } else {
        res.status(500).json({ 
          error: 'Failed to create order' 
        });
      }
    }
  });

  // Get all orders (admin endpoint)
  app.get('/api/orders', async (req, res) => {
    try {
      const orders = await storage.getAllOrders();
      res.json(orders);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      res.status(500).json({ error: 'Failed to fetch orders' });
    }
  });

  // Get specific order
  app.get('/api/orders/:id', async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        res.status(404).json({ error: 'Order not found' });
        return;
      }
      res.json(order);
    } catch (error) {
      console.error('Failed to fetch order:', error);
      res.status(500).json({ error: 'Failed to fetch order' });
    }
  });

  // Update order status
  app.patch('/api/orders/:id/status', async (req, res) => {
    try {
      const { status } = req.body;
      await storage.updateOrderStatus(req.params.id, status);
      res.json({ success: true, message: 'Order status updated' });
    } catch (error) {
      console.error('Failed to update order status:', error);
      res.status(500).json({ error: 'Failed to update order status' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
