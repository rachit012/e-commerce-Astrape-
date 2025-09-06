const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
    try {
        if (Array.isArray(req.body)) {
            const products = await Product.insertMany(req.body);
            res.status(201).json(products);
        } else {
            const product = new Product(req.body);
            await product.save();
            res.status(201).json(product);
        }
    } catch (error) {
        res.status(400).json({ message: "Error creating product(s)", error });
    }
};

exports.getProducts = async (req, res) => {
  const { category, priceMin, priceMax, search } = req.query;
  let filter = {};
  if (category) filter.category = category;
  if (priceMin || priceMax) {
    filter.price = {};
    if (priceMin) filter.price.$gte = Number(priceMin);
    if (priceMax) filter.price.$lte = Number(priceMax);
  }
  if (search) {
    filter.name = { $regex: search, $options: 'i' };
  }
  try {
    const products = await Product.find(filter);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};