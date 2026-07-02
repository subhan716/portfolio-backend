import Message from '../models/Message.js';
import nodemailer from 'nodemailer';

// @desc    Send a new message
// @route   POST /api/contact
// @access  Public
export const sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // 1. Save message to MongoDB
    const newMessage = new Message({ name, email, message });
    await newMessage.save();

    // 2. Setup Nodemailer (To send you an email alert)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      let mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: `New Portfolio Message from ${name}`,
        text: `You have a new message from your portfolio!\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`,
      };

      await transporter.sendMail(mailOptions);
    }

    res.status(201).json({ success: true, message: 'Message sent and saved successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Message send karne mein error aayi', error });
  }
};
