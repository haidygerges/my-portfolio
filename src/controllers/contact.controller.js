const Contact   = require('../models/contact.model');
const nodemailer = require('nodemailer');


const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,   
    pass: process.env.EMAIL_PASS,   
  },
});


const sendMessage = async (req, res) => {
  const { name, email, message } = req.body;

  
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  try {
    
    const newContact = await Contact.create({ name, email, message });

   
    await transporter.sendMail({
      from:    `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to:      process.env.EMAIL_USER,          // وصلك على إيميلك
      subject: `📩 New message from ${name}`,
      html: `
        <h2 style="color:#7c3aed;">New Portfolio Message</h2>
        <p><strong>Name:</strong>    ${name}</p>
        <p><strong>Email:</strong>   ${email}</p>
        <p><strong>Message:</strong></p>
        <p style="background:#f4f4f4;padding:12px;border-radius:8px;">${message}</p>
        <hr/>
        <small>Sent at ${new Date().toLocaleString()}</small>
      `,
    });

    
    await transporter.sendMail({
      from:    `"Haidy Gerges" <${process.env.EMAIL_USER}>`,
      to:      email,
      subject: `Thanks for reaching out, ${name}! 🙌`,
      html: `
        <h2 style="color:#7c3aed;">Hey ${name}! 👋</h2>
        <p>Thank you for your message. I'll get back to you as soon as possible!</p>
        <br/>
        <p>Best regards,</p>
        <p><strong>Haidy Gerges</strong> — MERN Stack Developer</p>
      `,
    });

    res.status(201).json({ success: true, message: 'Message sent successfully!', data: newContact });

  } catch (err) {
    console.error('❌ Error:', err.message);
    res.status(500).json({ success: false, message: 'Server error, please try again.' });
  }
};

module.exports = { sendMessage };
