import Product from '../models/Product.js';

export const getAllProducts = async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    let filter = {};

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    let query = Product.find(filter);

    if (sort === 'price-asc') {
      query = query.sort({ price: 1 });
    } else if (sort === 'price-desc') {
      query = query.sort({ price: -1 });
    } else if (sort === 'newest') {
      query = query.sort({ createdAt: -1 });
    }

    const products = await query.exec();
    return res.status(200).json(products);
  } catch (error) {
    console.error('Get products error:', error);
    return res.status(500).json({ message: 'Server error while fetching products.' });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    return res.status(200).json(product);
  } catch (error) {
    console.error('Get product error:', error);
    return res.status(500).json({ message: 'Server error while fetching product.' });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock, image, rating, reviews } = req.body;

    const newProduct = new Product({
      name,
      description,
      price,
      category,
      stock,
      image,
      rating,
      reviews,
    });

    await newProduct.save();
    return res.status(201).json(newProduct);
  } catch (error) {
    console.error('Create product error:', error);
    return res.status(500).json({ message: 'Server error while creating product.' });
  }
};
