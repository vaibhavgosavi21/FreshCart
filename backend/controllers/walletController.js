const User = require('../models/User');

// ── GET /api/wallet ───────────────────────────────────────────────────────────
const getWallet = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('walletBalance name');
    res.json({ success: true, data: { walletBalance: user.walletBalance } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST /api/wallet/add ──────────────────────────────────────────────────────
const addMoney = async (req, res) => {
  try {
    const { amount } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $inc: { walletBalance: Number(amount) } },
      { new: true }
    ).select('walletBalance name');

    res.json({
      success: true,
      message: `₹${amount} added to your wallet successfully`,
      data:    { walletBalance: user.walletBalance },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getWallet, addMoney };
