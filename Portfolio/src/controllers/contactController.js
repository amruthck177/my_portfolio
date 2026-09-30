const ContactService = require('../services/contactService');

class ContactController {
  static sendMessage(req, res) {
    const { name, email, subject, message } = req.body;
    const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

    const result = ContactService.saveMessage({
      name,
      email,
      subject,
      message,
      ip: clientIp
    });

    res.status(201).json({
      success: true,
      message: 'Your inquiry has been successfully received. Amruth will respond to your email shortly.',
      details: result
    });
  }

  static getMessages(req, res) {
    const limit = parseInt(req.query.limit, 10) || 50;
    const messages = ContactService.getMessages(limit);

    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages
    });
  }
}

module.exports = ContactController;
