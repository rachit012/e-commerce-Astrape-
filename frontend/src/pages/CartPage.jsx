import React from 'react';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cart, removeFromCart } = useCart();

  const totalPrice = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-6">Your Shopping Cart</h1>
      {cart.length === 0 ? (
        <p className="text-gray-400">Your cart is empty.</p>
      ) : (
        <div>
          {cart.map(item => (
            <div key={item.product._id} className="flex items-center justify-between p-4 mb-4 bg-gray-700 rounded-md">
              <div className="flex items-center">
                <img src={item.product.imageUrl} alt={item.product.name} className="w-20 h-20 object-cover rounded mr-4"/>
                <div>
                  <h2 className="text-lg font-semibold">{item.product.name}</h2>
                  <p className="text-gray-400">${item.product.price.toFixed(2)} x {item.quantity}</p>
                </div>
              </div>
              <div className="flex items-center">
                 <p className="text-lg font-bold mr-6">${(item.product.price * item.quantity).toFixed(2)}</p>
                 <button onClick={() => removeFromCart(item.product._id)} className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded-md transition-colors">Remove</button>
              </div>
            </div>
          ))}
          <div className="mt-6 pt-4 border-t border-gray-600 text-right">
            <h2 className="text-2xl font-bold">Total: ${totalPrice.toFixed(2)}</h2>
            <button className="mt-4 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-md text-lg font-semibold transition-colors">Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;