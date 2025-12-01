const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  },
  doctorName: String,
  doctorLicense: String,
  patientName: String,
  diagnosis: String,
  prescribedMedicines: [{
    medicineName: String,
    dosage: String,
    frequency: String,
    duration: String
  }],
  prescriptionDate: Date,
  expiryDate: Date,
  files: [String],
  status: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending'
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  verifiedAt: Date,
  rejectionReason: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Prescription', prescriptionSchema);