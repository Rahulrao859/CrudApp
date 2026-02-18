const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');

// Validation rules
const createProductValidators = [
    body('name').trim().notEmpty().withMessage('Product name is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('category').isIn(['crypto', 'stocks', 'forex', 'commodities', 'etf', 'other']).withMessage('Invalid category'),
    body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
];

// Run validators manually (Express 5 compatible)
const runValidation = async (validators, req) => {
    for (const validator of validators) {
        await validator.run(req);
    }
    return validationResult(req);
};

// @desc    Get all products
// @route   GET /api/v1/products
// @access  Public
const getProducts = async (req, res, next) => {
    try {
        const { category, page = 1, limit = 10 } = req.query;
        const query = category ? { category } : {};

        const skip = (page - 1) * limit;
        const total = await Product.countDocuments(query);
        const products = await Product.find(query)
            .populate('createdBy', 'name email')
            .skip(skip)
            .limit(Number(limit))
            .sort('-createdAt');

        res.status(200).json({
            success: true,
            count: products.length,
            total,
            pagination: { page: Number(page), limit: Number(limit), pages: Math.ceil(total / limit) },
            data: products,
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get single product
// @route   GET /api/v1/products/:id
// @access  Public
const getProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id).populate('createdBy', 'name email');
        if (!product) {
            return res.status(404).json({ success: false, error: 'Product not found' });
        }
        res.status(200).json({ success: true, data: product });
    } catch (err) {
        next(err);
    }
};

// @desc    Create product
// @route   POST /api/v1/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
    try {
        const errors = await runValidation(createProductValidators, req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, error: errors.array().map(e => e.msg) });
        }

        req.body.createdBy = req.user.id;
        const product = await Product.create(req.body);
        res.status(201).json({ success: true, data: product });
    } catch (err) {
        next(err);
    }
};

// @desc    Update product
// @route   PUT /api/v1/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
    try {
        let product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, error: 'Product not found' });
        }

        product = await Product.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({ success: true, data: product });
    } catch (err) {
        next(err);
    }
};

// @desc    Delete product
// @route   DELETE /api/v1/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, error: 'Product not found' });
        }

        await product.deleteOne();
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        next(err);
    }
};

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct };
