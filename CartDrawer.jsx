import React from 'react';
import { useCart } from './CartContext';
import api from './api';

const CartDrawer = ({ isOpen, onClose }) => {
    const { cartItems, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

    const handleCheckout = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return alert('Please login to place an order');

            const orderData = {
                items: cartItems.map(item => ({
                    productId: item._id,
                    name: item.name,
                    price: item.price,
                    qty: item.qty
                })),
                totalPrice
            };

            await api.post('/orders', orderData);

            alert('Order placed successfully!');
            clearCart();
            onClose();
        } catch (error) {
            console.error('Checkout failed', error);
            alert('Failed to place order. Ensure you are logged in.');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose}></div>
            <div className="relative w-full max-w-md bg-white dark:bg-gray-900 h-full shadow-2xl flex flex-col animate-slide-in-right">
                <div className="p-6 border-b dark:border-gray-800 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Shopping Cart</h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {cartItems.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400">
                            <svg className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                            <p>Your cart is empty</p>
                        </div>
                    ) : (
                        cartItems.map(item => (
                            <div key={item._id} className="flex gap-4 items-center animate-fade-in-up">
                                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl shadow-sm" />
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold truncate">{item.name}</h4>
                                    <p className="text-primary font-medium">${item.price}</p>
                                    <div className="flex items-center gap-3 mt-2">
                                        <div className="flex items-center border dark:border-gray-700 rounded-lg overflow-hidden">
                                            <button onClick={() => updateQuantity(item._id, -1)} className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">-</button>
                                            <span className="px-2 text-sm font-semibold">{item.qty}</span>
                                            <button onClick={() => updateQuantity(item._id, 1)} className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">+</button>
                                        </div>
                                        <button onClick={() => removeFromCart(item._id)} className="text-red-500 hover:text-red-600 text-xs font-medium underline">Remove</button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="p-6 border-t dark:border-gray-800">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-gray-500 font-medium">Subtotal</span>
                            <span className="text-2xl font-bold text-primary">${totalPrice.toFixed(2)}</span>
                        </div>
                        <button onClick={handleCheckout} className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-2xl font-bold shadow-lg transition-all active:scale-95">
                            Checkout
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartDrawer;