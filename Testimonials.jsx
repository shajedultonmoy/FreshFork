import React, { useState, useEffect } from 'react';
import api from './api';

const Testimonials = () => {
    const [reviews, setReviews] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', rating: 5, comment: '' });

    useEffect(() => {
        fetchReviews();
    }, []);

    const fetchReviews = async () => {
        try {
            const { data } = await api.get('/reviews');
            if (data && data.length > 0) {
                setReviews(data);
            } else {
                throw new Error('Empty');
            }
        } catch (error) {
            setReviews([
                { _id: '1', name: 'James Wilson', rating: 5, comment: 'The burgers are incredibly fresh and juicy! Best in town.', isVerified: true, image: 'https://i.pravatar.cc/150?u=1' },
                { _id: '2', name: 'Sarah Chen', rating: 5, comment: 'Loved the seafood platter. Very fresh and perfectly cooked.', isVerified: true, image: 'https://i.pravatar.cc/150?u=2' },
                { _id: '3', name: 'Michael Ross', rating: 4, comment: 'Great atmosphere and fast service. Highly recommended!', isVerified: false, image: 'https://i.pravatar.cc/150?u=3' }
            ]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/reviews', formData);
            setFormData({ name: '', rating: 5, comment: '' });
            setShowForm(false);
            fetchReviews();
        } catch (error) {
            alert('Submission failed. Please try again.');
        }
    };

    const StarIcon = ({ filled, onClick }) => (
        <svg
            onClick={onClick}
            className={`w-6 h-6 ${onClick ? 'cursor-pointer' : ''} ${filled ? 'text-secondary' : 'text-gray-300'}`}
            fill="currentColor" viewBox="0 0 20 20"
        >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
    );

    return (
        <section className="container mx-auto px-4 py-20 bg-gray-50 dark:bg-gray-900/40 rounded-[3rem] my-20">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 dark:text-white">Happy <span className="text-primary">Customers</span></h2>
                <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto">Real stories from our beloved diners who crave the FreshFork experience.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {reviews.map((review) => (
                    <div key={review._id} className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
                        <div className="flex items-center gap-4 mb-6">
                            <img src={review.image} alt={review.name} className="w-14 h-14 rounded-2xl shadow-inner border-2 border-primary/20" />
                            <div>
                                <h4 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                    {review.name}
                                    {review.isVerified && <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>}
                                </h4>
                                <div className="flex gap-0.5 mt-1">
                                    {[...Array(5)].map((_, i) => <StarIcon key={i} filled={i < review.rating} />)}
                                </div>
                            </div>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed italic">"{review.comment}"</p>
                        {review.isVerified && <p className="text-[10px] font-bold text-primary mt-4 tracking-widest uppercase">Verified Forker</p>}
                    </div>
                ))}
            </div>

            <div className="text-center">
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-xl hover:shadow-primary/20 active:scale-95"
                >
                    {showForm ? 'Cancel Review' : 'Share Your Experience'}
                </button>
            </div>

            {showForm && (
                <div className="mt-12 max-w-2xl mx-auto bg-white dark:bg-gray-800 p-10 rounded-[2.5rem] shadow-2xl animate-fade-in-up border border-primary/10">
                    <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-white">Write a Review</h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300">Name</label>
                                <input
                                    type="text" required
                                    className="w-full p-4 bg-gray-50 dark:bg-gray-700 border-none rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300">Rating</label>
                                <div className="flex gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-2xl">
                                    {[1, 2, 3, 4, 5].map(num => (
                                        <StarIcon
                                            key={num}
                                            filled={formData.rating >= num}
                                            onClick={() => setFormData({ ...formData, rating: num })}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300">Your Feedback</label>
                            <textarea
                                required rows="4"
                                className="w-full p-4 bg-gray-50 dark:bg-gray-700 border-none rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                                placeholder="Tell us about the food and service..."
                                value={formData.comment}
                                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                            ></textarea>
                        </div>
                        <button type="submit" className="w-full bg-primary text-white py-5 rounded-2xl font-extrabold text-lg hover:bg-primary-dark transition-all shadow-lg">
                            Publish Review
                        </button>
                    </form>
                </div>
            )}
        </section>
    );
};

export default Testimonials;