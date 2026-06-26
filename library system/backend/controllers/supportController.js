import Support from '../models/Support.js';

export const createSupportRequest = async (req, res) => {
  try {
    const { userId, orderId, subject, message } = req.body;

    if (!userId || !subject || !message) {
      return res.status(400).json({ message: 'User, subject and message are required.' });
    }

    const supportRequest = new Support({
      userId,
      orderId,
      subject,
      message,
    });

    await supportRequest.save();

    return res.status(201).json({ message: 'Support request submitted successfully.' });
  } catch (error) {
    console.error('Support request error:', error);
    return res.status(500).json({ message: 'Server error while creating support request.' });
  }
};
