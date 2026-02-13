const { Schema, model } = require('mongoose');

const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    products: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Product',
      },
    ],
  },
  {
    timestamps: true,
  }
);
exports.Category = model('Category', categorySchema);

const productSchema = new Schema(
  {
    name: { type: String, required: true },
    rating: { type: Number, default: null },
  },
  {
    timestamps: true,
  }
);
exports.Product = model('Product', productSchema);

const ratingSchema = new Schema(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
    },
    value: { type: Number, required: true },
  },
  {
    timestamps: true,
  }
);
exports.Rating = model('Rating', ratingSchema);
