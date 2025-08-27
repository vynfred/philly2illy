const functions = require('firebase-functions');
const admin = require('firebase-admin');
const cors = require('cors')({ origin: true });
const nodemailer = require('nodemailer');

// Initialize Firebase Admin
admin.initializeApp();

// Email configuration
// Note: You'll need to set these environment variables using Firebase CLI:
// firebase functions:config:set email.user="your-email@gmail.com" email.pass="your-app-password"
const emailConfig = {
  service: 'gmail',
  auth: {
    user: functions.config().email?.user || process.env.EMAIL_USER,
    pass: functions.config().email?.pass || process.env.EMAIL_PASS
  }
};

// Create reusable transporter object
const transporter = nodemailer.createTransporter(emailConfig);

// Contact form handler
exports.contact = functions.https.onRequest(async (req, res) => {
  return cors(req, res, async () => {
    // Only allow POST requests
    if (req.method !== 'POST') {
      return res.status(405).json({
        success: false,
        message: 'Method not allowed'
      });
    }

    try {
      const { name, email, phone, eventType, message, timestamp } = req.body;

      // Validate required fields
      if (!name || !email || !message) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, and message are required'
        });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid email format'
        });
      }

      // Rate limiting - check if same email sent message recently
      const recentSubmission = await checkRecentSubmission(email);
      if (recentSubmission) {
        return res.status(429).json({
          success: false,
          message: 'Please wait before sending another message'
        });
      }

      // Store the contact form submission in Firestore
      const submissionData = {
        name,
        email,
        phone: phone || '',
        eventType: eventType || '',
        message,
        timestamp: timestamp || admin.firestore.FieldValue.serverTimestamp(),
        status: 'new',
        ipAddress: req.ip || 'unknown'
      };

      const docRef = await admin.firestore()
        .collection('contact_submissions')
        .add(submissionData);

      // Prepare email content
      const emailSubject = `New Contact Form Submission - ${eventType || 'General Inquiry'}`;
      const emailHtml = generateEmailHTML({
        name,
        email,
        phone,
        eventType,
        message,
        submissionId: docRef.id,
        timestamp: new Date().toLocaleString()
      });

      // Send email notification
      const mailOptions = {
        from: `"Philly2Illy Website" <${emailConfig.auth.user}>`,
        to: 'your-business-email@example.com', // Replace with your business email
        replyTo: email,
        subject: emailSubject,
        html: emailHtml
      };

      await transporter.sendMail(mailOptions);

      // Send confirmation email to the user
      const confirmationMailOptions = {
        from: `"Philly2Illy" <${emailConfig.auth.user}>`,
        to: email,
        subject: 'Thank you for contacting Philly2Illy!',
        html: generateConfirmationEmailHTML(name)
      };

      await transporter.sendMail(confirmationMailOptions);

      // Log successful submission
      console.log('Contact form submission processed:', docRef.id);

      return res.status(200).json({
        success: true,
        message: 'Message sent successfully',
        submissionId: docRef.id
      });

    } catch (error) {
      console.error('Error processing contact form:', error);
      
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  });
});

// Helper function to check for recent submissions
async function checkRecentSubmission(email) {
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
  
  const recentSubmissions = await admin.firestore()
    .collection('contact_submissions')
    .where('email', '==', email)
    .where('timestamp', '>', fiveMinutesAgo)
    .limit(1)
    .get();

  return !recentSubmissions.empty;
}

// Generate HTML email for business notification
function generateEmailHTML(data) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Contact Form Submission</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #ff6b35; color: white; padding: 20px; text-align: center; }
        .content { background-color: #f9f9f9; padding: 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #555; }
        .value { margin-top: 5px; }
        .message-box { background-color: white; padding: 15px; border-left: 4px solid #ff6b35; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>New Contact Form Submission</h1>
        </div>
        <div class="content">
          <div class="field">
            <div class="label">Name:</div>
            <div class="value">${data.name}</div>
          </div>
          <div class="field">
            <div class="label">Email:</div>
            <div class="value"><a href="mailto:${data.email}">${data.email}</a></div>
          </div>
          ${data.phone ? `
          <div class="field">
            <div class="label">Phone:</div>
            <div class="value"><a href="tel:${data.phone}">${data.phone}</a></div>
          </div>
          ` : ''}
          ${data.eventType ? `
          <div class="field">
            <div class="label">Event Type:</div>
            <div class="value">${data.eventType}</div>
          </div>
          ` : ''}
          <div class="field">
            <div class="label">Message:</div>
            <div class="message-box">${data.message.replace(/\n/g, '<br>')}</div>
          </div>
          <div class="field">
            <div class="label">Submitted:</div>
            <div class="value">${data.timestamp}</div>
          </div>
          <div class="field">
            <div class="label">Submission ID:</div>
            <div class="value">${data.submissionId}</div>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

// Generate confirmation email HTML
function generateConfirmationEmailHTML(name) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Thank you for contacting Philly2Illy!</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #ff6b35; color: white; padding: 20px; text-align: center; }
        .content { background-color: #f9f9f9; padding: 20px; }
        .cta { background-color: #ff6b35; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Thank You, ${name}!</h1>
        </div>
        <div class="content">
          <p>Thank you for reaching out to Philly2Illy! We've received your message and will get back to you within 24 hours.</p>
          
          <p>We're excited to learn more about your event and how we can make it unforgettable with the perfect music and entertainment.</p>
          
          <p>In the meantime, feel free to check out our social media for the latest updates and event highlights:</p>
          
          <p>
            <a href="#" class="cta">Follow Us on Instagram</a>
            <a href="#" class="cta">Like Us on Facebook</a>
          </p>
          
          <p>Best regards,<br>
          The Philly2Illy Team</p>
          
          <hr>
          <p style="font-size: 12px; color: #666;">
            This is an automated confirmation email. Please do not reply to this message.
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
}

// Health check endpoint
exports.health = functions.https.onRequest((req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});
