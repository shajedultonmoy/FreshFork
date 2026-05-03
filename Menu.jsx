import React, { useEffect, useState } from 'react';
import api from './api';
import { useCart } from './CartContext';

const Menu = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await api.get('/products');
                setProducts(data);
            } catch (error) {
                console.error("Failed to fetch menu:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

    return (
        <section className="container mx-auto px-4 py-16 md:py-24">
            {loading && (
                <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
                </div>
            )}

            {!loading && (
                <>
                    <h2 className="text-3xl md:text-5xl font-bold text-center mb-4 animate-fade-in-up">Our Fresh Menu</h2>
                    <p className="text-center text-gray-500 mb-10 max-w-2xl mx-auto">Discover our wide variety of delicious options, prepared fresh daily.</p>

                    <div className="flex justify-start md:justify-center gap-3 mb-12 overflow-x-auto pb-4 no-scrollbar">
                        {['all', 'local', 'seafood', 'burgers', 'pizzas'].map(cat => (
                            <button key={cat} onClick={() => setFilter(cat)} className={`px-6 py-2 rounded-full capitalize whitespace-nowrap transition-all duration-300 ${filter === cat ? 'bg-primary text-white shadow-lg scale-105' : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                        {filtered.map(item => (
                            <div key={item._id} className="bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-2xl overflow-hidden transform hover:-translate-y-2 transition-all duration-500 group">
                                <div className="overflow-hidden h-48 md:h-56">
                                    <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold">{item.name}</h3>
                                    <p className="text-gray-500 text-sm my-2">{item.description}</p>
                                    <div className="flex justify-between items-center mt-4">
                                        <span className="text-primary font-bold text-lg">${item.price}</span>
                                        <button
                                            onClick={() => addToCart(item)}
                                            className="bg-primary hover:bg-primary-dark text-white p-2 rounded-full shadow-md active:scale-90 transition-all"
                                            aria-label="Add to cart"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </section>
    );
};

export default Menu;