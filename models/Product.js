const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  originalPrice: {
    type: Number,
    min: 0
  },
  category: {
    type: String,
    required: true,
    enum: ['pain-relief', 'antibiotics', 'vitamins', 'first-aid', 'chronic-disease', 'other']
  },
  image: {
    type: String,
    required: true
  },
  images: [String],
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  requiresPrescription: {
    type: Boolean,
    default: false
  },
  prescriptionRequired: {
    type: Boolean,
    default: false
  },
  dosage: String,
  manufacturer: String,
  expiryDate: Date,
  activeIngredients: [String],
  sideEffects: [String],
  contraindications: [String],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Stock level virtual
productSchema.virtual('stockStatus').get(function() {
  if (this.stock === 0) return 'out-of-stock';
  if (this.stock < 10) return 'low-stock';
  return 'in-stock';
});

module.exports = mongoose.model('Product', productSchema);