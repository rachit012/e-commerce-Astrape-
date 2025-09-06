const User = require('../models/User');
const Product = require('../models/Product');

const populateCart = 'cart.product';

exports.getCart = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate(populateCart);
        res.json(user.cart);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.addToCart = async (req, res) => {
    const { productId, quantity } = req.body;
    try {
        const user = await User.findById(req.user._id);
        const itemIndex = user.cart.findIndex(p => p.product.toString() === productId);
        if (itemIndex > -1) {
            user.cart[itemIndex].quantity += quantity;
        } else {
            user.cart.push({ product: productId, quantity });
        }
        await user.save();
        const populatedUser = await user.populate(populateCart);
        res.status(200).json(populatedUser.cart);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

exports.removeFromCart = async (req, res) => {
    const { productId } = req.params;
    try {
        const user = await User.findById(req.user._id);
        user.cart = user.cart.filter(p => p.product.toString() !== productId);
        await user.save();
        const populatedUser = await user.populate(populateCart);
        res.status(200).json(populatedUser.cart);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.syncCart = async (req, res) => {
    const { localCart } = req.body;
    try {
        const user = await User.findById(req.user._id);
        for (const localItem of localCart) {
            const dbItemIndex = user.cart.findIndex(dbItem => dbItem.product.toString() === localItem.product._id);
            if (dbItemIndex > -1) {
                user.cart[dbItemIndex].quantity += localItem.quantity;
            } else {
                user.cart.push({ product: localItem.product._id, quantity: localItem.quantity });
            }
        }
        await user.save();
        const populatedUser = await user.populate(populateCart);
        res.status(200).json(populatedUser.cart);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};