const mongoose = require('mongoose');
const loanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  amount: Number,
  purpose: String,
  durationMonths: Number,
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  repayments: [{
    dueDate: Date,
    amountDue: Number,
    paid: { type: Boolean, default: false }
  }]
});
module.exports = mongoose.model('LoanApplication', loanSchema);