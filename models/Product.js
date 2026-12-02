const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    category: { type: String, enum: ['Abayas', 'Hijabs', 'Sets'], required: true },
    price: { type: Number, required: true, min: 0 },
    oldPrice: { type: Number, default: 0 },
    description: { type: String, default: '' },
    details: [String], // bullet points shown on the product page
    fabric: { type: String, default: '' },
    // Real photo URLs (Cloudinary, your own /public/images, etc). If empty the site shows a designed illustration.
    images: [String],
    colors: [{ name: String, hex: String }],
    sizes: [String],
    featured: { type: Boolean, default: false },
    isNew: { type: Boolean, default: false },
    inStock: { type: Boolean, default: true },
    rating: { type: Number, default: 4.8 },
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true, suppressReservedKeysWarning: true }
);

productSchema.pre('validate', function (next) {
  if (!this.slug && this.name) {
    this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);
