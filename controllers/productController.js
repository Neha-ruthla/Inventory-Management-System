const Product = require('../models/Product');

// Add a new product
exports.addProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ message: 'Product added successfully', product });
  } catch (error) {
    next(error);
  }
};

// Get products with search, sorting and pagination
exports.getProducts = async (req, res, next) => {
  try {
    const { category, search, sortBy = 'createdAt', order = 'desc', page = 1, limit = 10 } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (search) filter.name = { $regex: search, $options: 'i' };

    const products = await Product.find(filter)
      .sort({ [sortBy]: order === 'asc' ? 1 : -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await Product.countDocuments(filter);
    res.json({ total, page: Number(page), products });
  } catch (error) {
    next(error);
  }
};

// Get one product
exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    next(error);
  }
};

// Update product details
exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id, req.body, { new: true, runValidators: true }
    );
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product updated successfully', product });
  } catch (error) {
    next(error);
  }
};

// Increase or decrease stock
exports.updateStock = async (req, res, next) => {
  try {
    const change = Number(req.body.change);
    if (!Number.isFinite(change) || change === 0) {
      return res.status(400).json({ message: 'Enter a valid non-zero stock change' });
    }

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    if (product.quantity + change < 0) {
      return res.status(400).json({ message: 'Stock cannot be negative' });
    }

    product.quantity += change;
    await product.save();
    res.json({ message: 'Stock updated successfully', product });
  } catch (error) {
    next(error);
  }
};

// Delete a product
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// Products which have low stock
exports.lowStockProducts = async (req, res, next) => {
  try {
    const products = await Product.find({
      $expr: { $lte: ['$quantity', '$reorderLevel'] }
    });
    res.json({ count: products.length, products });
  } catch (error) {
    next(error);
  }
};

// Category-wise inventory summary
exports.categorySummary = async (req, res, next) => {
  try {
    const summary = await Product.aggregate([
      {
        $group: {
          _id: '$category',
          totalProducts: { $sum: 1 },
          totalQuantity: { $sum: '$quantity' },
          totalValue: { $sum: { $multiply: ['$price', '$quantity'] } }
        }
      },
      { $sort: { _id: 1 } }
    ]);
    res.json(summary);
  } catch (error) {
    next(error);
  }
};
