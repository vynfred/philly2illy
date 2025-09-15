const functions = require("firebase-functions");
const admin = require("firebase-admin");
const cors = require("cors")({origin: true});

// Initialize Firebase Admin
admin.initializeApp();

// Simple contact form handler
exports.contact = functions.https.onRequest(async (req, res) => {
  return cors(req, res, async () => {
    // Only allow POST requests
    if (req.method !== "POST") {
      return res.status(405).json({
        success: false,
        message: "Method not allowed",
      });
    }

    try {
      const {name, email, message} = req.body;

      // Validate required fields
      if (!name || !email || !message) {
        return res.status(400).json({
          success: false,
          message: "Name, email, and message are required",
        });
      }

      // Store the contact form submission in Firestore
      const submissionData = {
        name,
        email,
        message,
        timestamp: admin.firestore.FieldValue.serverTimestamp(),
        status: "new",
      };

      const docRef = await admin.firestore()
          .collection("contact_submissions")
          .add(submissionData);

      // Log successful submission
      console.log("Contact form submission processed:", docRef.id);

      return res.status(200).json({
        success: true,
        message: "Message sent successfully",
        submissionId: docRef.id,
      });
    } catch (error) {
      console.error("Error processing contact form:", error);

      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  });
});

// Health check endpoint
exports.health = functions.https.onRequest((req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});
