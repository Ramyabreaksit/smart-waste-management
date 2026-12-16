const mongoose = require('mongoose');

module.exports = mongoose.model('Report', new mongoose.Schema({
  area: { type: String, required: true },
  landmark: { type: String, required: true },
  description: { type: String, required: true, minlength: 10 },
  wasteType: { type: String, required: true, enum: ['Household', 'Plastic', 'Construction', 'Other'] },
  status: { type: String, enum: ['Reported', 'In Progress', 'Collected'], default: 'Reported' },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now }
}));