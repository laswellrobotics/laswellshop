const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Configure email transporter
// Using Gmail with app-specific password
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER || 'laswellrobotics@gmail.com',
    pass: process.env.GMAIL_PASSWORD || '', // Set this in .env
  },
});

/**
 * Send order confirmation email
 * POST /api/send-order-email
 */
app.post('/api/send-order-email', async (req, res) => {
  try {
    const {
      orderId,
      customerName,
      customerEmail,
      customerPhone,
      customerAddress,
      customerCity,
      customerState,
      customerPincode,
      items,
      totals,
    } = req.body;

    // Validate required fields
    if (!orderId || !customerName || !customerEmail || !items) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields',
      });
    }

    // Format items for email
    const itemsHTML = items
      .map(
        (item) => `
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #ddd;">
            ${item.name}
          </td>
          <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: center;">
            ${item.quantity}
          </td>
          <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: right;">
            ₹${item.price.toLocaleString('en-IN')}
          </td>
          <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: right;">
            ₹${(item.price * item.quantity).toLocaleString('en-IN')}
          </td>
        </tr>
      `
      )
      .join('');

    // Create HTML email template
    const emailHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              border: 1px solid #ddd;
              border-radius: 8px;
              overflow: hidden;
            }
            .header {
              background: linear-gradient(135deg, #0066cc 0%, #0052a3 100%);
              color: white;
              padding: 30px;
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 28px;
            }
            .content {
              padding: 30px;
            }
            .section {
              margin-bottom: 30px;
            }
            .section h2 {
              color: #0066cc;
              font-size: 18px;
              border-bottom: 2px solid #0066cc;
              padding-bottom: 10px;
              margin: 0 0 15px 0;
            }
            .info-row {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              border-bottom: 1px solid #eee;
            }
            .info-label {
              font-weight: bold;
              color: #555;
            }
            .info-value {
              text-align: right;
              color: #333;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 15px 0;
            }
            table th {
              background: #f5f5f5;
              padding: 12px;
              text-align: left;
              font-weight: bold;
              color: #333;
              border-bottom: 2px solid #0066cc;
            }
            .totals {
              margin-top: 20px;
              padding-top: 20px;
              border-top: 2px solid #0066cc;
            }
            .total-row {
              display: flex;
              justify-content: space-between;
              padding: 10px 0;
              font-size: 16px;
            }
            .total-row.grand-total {
              font-size: 20px;
              font-weight: bold;
              color: #0066cc;
            }
            .footer {
              background: #f9f9f9;
              padding: 20px;
              text-align: center;
              font-size: 12px;
              color: #666;
              border-top: 1px solid #ddd;
            }
            .success-badge {
              display: inline-block;
              background: #4caf50;
              color: white;
              padding: 5px 15px;
              border-radius: 20px;
              font-size: 12px;
              margin-top: 10px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <!-- Header -->
            <div class="header">
              <h1>🎉 Order Confirmed!</h1>
              <p style="margin: 10px 0 0 0; opacity: 0.9;">Laswell Robotics Store</p>
              <div class="success-badge">✓ Order Successfully Placed</div>
            </div>

            <!-- Content -->
            <div class="content">
              <!-- Order Info -->
              <div class="section">
                <h2>Order Information</h2>
                <div class="info-row">
                  <span class="info-label">Order ID:</span>
                  <span class="info-value"><strong>${orderId}</strong></span>
                </div>
                <div class="info-row">
                  <span class="info-label">Order Date:</span>
                  <span class="info-value">${new Date().toLocaleDateString('en-IN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Status:</span>
                  <span class="info-value" style="color: #4caf50; font-weight: bold;">Processing</span>
                </div>
              </div>

              <!-- Customer Info -->
              <div class="section">
                <h2>Delivery Information</h2>
                <div class="info-row">
                  <span class="info-label">Name:</span>
                  <span class="info-value">${customerName}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Email:</span>
                  <span class="info-value">${customerEmail}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Phone:</span>
                  <span class="info-value">${customerPhone}</span>
                </div>
                <div class="section" style="margin-top: 15px; margin-bottom: 0;">
                  <strong>Shipping Address:</strong>
                  <div style="margin-top: 10px; padding: 10px; background: #f9f9f9; border-left: 3px solid #0066cc;">
                    ${customerAddress}<br/>
                    ${customerCity}, ${customerState} ${customerPincode}
                  </div>
                </div>
              </div>

              <!-- Order Items -->
              <div class="section">
                <h2>Order Items</h2>
                <table>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th style="text-align: center;">Qty</th>
                      <th style="text-align: right;">Price</th>
                      <th style="text-align: right;">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${itemsHTML}
                  </tbody>
                </table>

                <!-- Totals -->
                <div class="totals">
                  <div class="total-row">
                    <span>Subtotal:</span>
                    <span>₹${totals.subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div class="total-row">
                    <span>Shipping:</span>
                    <span>${totals.shipping === 0 ? 'FREE' : '₹' + totals.shipping.toLocaleString('en-IN')}</span>
                  </div>
                  <div class="total-row">
                    <span>Tax (18% GST):</span>
                    <span>₹${totals.tax.toLocaleString('en-IN')}</span>
                  </div>
                  <div class="total-row grand-total">
                    <span>Total Amount:</span>
                    <span>₹${totals.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              <!-- Next Steps -->
              <div class="section">
                <h2>What's Next?</h2>
                <ul style="color: #666; margin: 0; padding-left: 20px;">
                  <li>We'll prepare your order for shipment</li>
                  <li>You'll receive a tracking number via email</li>
                  <li>Delivery typically takes 3-5 business days</li>
                  <li>Your order is safe and secure with us</li>
                </ul>
              </div>

              <!-- Contact Info -->
              <div class="section" style="margin-bottom: 0;">
                <h2>Need Help?</h2>
                <p style="margin: 0; color: #666;">
                  If you have any questions about your order, please contact us at:<br/>
                  <strong>Email:</strong> laswellrobotics@gmail.com<br/>
                  <strong>Phone:</strong> +91-XXXXXXXXXX
                </p>
              </div>
            </div>

            <!-- Footer -->
            <div class="footer">
              <p style="margin: 0;">
                © ${new Date().getFullYear()} Laswell Robotics Store. All rights reserved.<br/>
                This is an automated email. Please do not reply to this address.
              </p>
            </div>
          </div>
        </body>
      </html>
    `;

    // Email to customer
    const customerMailOptions = {
      from: process.env.GMAIL_USER || 'laswellrobotics@gmail.com',
      to: customerEmail,
      subject: `Order Confirmation - ${orderId} | Laswell Robotics`,
      html: emailHTML,
    };

    // Email to admin
    const adminMailOptions = {
      from: process.env.GMAIL_USER || 'laswellrobotics@gmail.com',
      to: 'laswellrobotics@gmail.com',
      subject: `NEW ORDER: ${orderId} - ${customerName}`,
      html: emailHTML + `
        <div style="margin-top: 40px; padding-top: 20px; border-top: 2px solid #ddd;">
          <h3>Admin Note:</h3>
          <p><strong>Customer Email:</strong> ${customerEmail}</p>
          <p><strong>Customer Phone:</strong> ${customerPhone}</p>
          <p><strong>Shipping Address:</strong> ${customerAddress}, ${customerCity}, ${customerState} ${customerPincode}</p>
          <p><strong>Order ID:</strong> ${orderId}</p>
          <p><strong>Total Amount:</strong> ₹${totals.total.toLocaleString('en-IN')}</p>
        </div>
      `,
    };

    // Send emails
    await transporter.sendMail(customerMailOptions);
    console.log('✅ Customer email sent to:', customerEmail);

    await transporter.sendMail(adminMailOptions);
    console.log('✅ Admin email sent to: laswellrobotics@gmail.com');

    // Success response
    return res.status(200).json({
      success: true,
      message: 'Order confirmation emails sent successfully',
      orderId: orderId,
    });
  } catch (error) {
    console.error('❌ Error sending email:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to send order confirmation',
      error: error.message,
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Email server is running' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n✅ Email server running on port ${PORT}`);
  console.log(`📧 Email configured for: ${process.env.GMAIL_USER || 'laswellrobotics@gmail.com'}`);
  console.log(`🌐 API endpoint: http://localhost:${PORT}/api/send-order-email\n`);
});
