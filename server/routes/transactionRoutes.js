const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const auth = require('../middleware/authMiddleware');

// ૧. GET Route
router.get('/all', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(transactions);
  } catch (err) { res.status(500).json({ msg: "Server Error" }); }
});

// ૨. POST Route
router.post('/add', auth, async (req, res) => {
  try {
    const newTx = new Transaction({ ...req.body, userId: req.user.id });
    await newTx.save();
    res.json(newTx);
  } catch (err) { res.status(500).json({ msg: "Save Error" }); }
});

// ૩. PUT Route (આ જ મિસિંગ છે તારામાં)
router.put('/update/:id', auth, async (req, res) => {
  try {
    const updated = await Transaction.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) { res.status(500).json({ msg: "Update Error" }); }
});

// ૪. DELETE Route
router.delete('/delete/:id', auth, async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (err) { res.status(500).json({ msg: "Delete Error" }); }
});

module.exports = router;