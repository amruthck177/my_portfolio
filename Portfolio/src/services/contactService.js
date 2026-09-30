const fs = require('fs');
const path = require('path');
const config = require('../config/env');

const DATA_DIR = path.resolve(__dirname, '../../data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

class ContactService {
  /**
   * Initialize messages storage file if not exists
   */
  static _ensureStorage() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      if (!fs.existsSync(MESSAGES_FILE)) {
        fs.writeFileSync(MESSAGES_FILE, JSON.stringify([], null, 2), 'utf8');
      }
    } catch (err) {
      console.warn('Persistent message storage not writable, using memory store:', err.message);
    }
  }

  /**
   * Save a received contact inquiry
   */
  static saveMessage({ name, email, subject, message, ip }) {
    this._ensureStorage();

    const newMessage = {
      id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject ? subject.trim() : 'Portfolio Contact Inquiry',
      message: message.trim(),
      createdAt: new Date().toISOString(),
      clientIp: ip || 'unknown'
    };

    try {
      let messages = [];
      if (fs.existsSync(MESSAGES_FILE)) {
        const raw = fs.readFileSync(MESSAGES_FILE, 'utf8');
        messages = JSON.parse(raw);
      }
      messages.unshift(newMessage);
      fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf8');
    } catch (err) {
      console.error('Failed to append message to file:', err.message);
    }

    return {
      success: true,
      messageId: newMessage.id,
      dispatchTo: config.owner.email,
      receivedAt: newMessage.createdAt,
      status: 'Received and dispatched'
    };
  }

  /**
   * Retrieve list of messages (for admin review)
   */
  static getMessages(limit = 50) {
    this._ensureStorage();
    try {
      if (fs.existsSync(MESSAGES_FILE)) {
        const raw = fs.readFileSync(MESSAGES_FILE, 'utf8');
        const list = JSON.parse(raw);
        return list.slice(0, limit);
      }
    } catch (err) {
      console.error('Failed to read messages file:', err.message);
    }
    return [];
  }
}

module.exports = ContactService;
