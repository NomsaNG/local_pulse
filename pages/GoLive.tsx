import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES, API_BASE_URL } from '../constants';
import { Camera, CheckCircle } from 'lucide-react';
import { useAppContext, NewEventData } from '../context/AppContext';

const GoLive: React.FC = () => {
  const { addEvent } = useAppContext();
  const navigate = useNavigate();

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    category: CATEGORIES[0],
    description: '',
    duration: 'Until 5 PM',
    location: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imagePreview) {
      alert('Please upload a cover photo.');
      return;
    }

    const newEventData: NewEventData = {
        ...formData,
        coverImageUrl: imagePreview
    };

    addEvent(newEventData);

    await fetch(`${API_BASE_URL}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newEventData)
    });

    setIsSubmitted(true);

    setTimeout(() => {
        navigate('/');
    }, 3000);
  };

  const inputClasses = "w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg border-2 border-transparent focus:border-pulse-orange focus:bg-white dark:focus:bg-dark-card outline-none transition-all";
  const labelClasses = "block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1";
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-6 text-gray-800 dark:text-dark-text"
    >
      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex flex-col items-center justify-center h-[calc(100vh-150px)] text-center"
          >
            <CheckCircle className="text-pulse-green w-24 h-24 mb-4" />
            <h2 className="text-3xl font-bold">You're Live on The Pulse!</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Your event is now visible to everyone in Cape Town.</p>
          </motion.div>
        ) : (
          <motion.div key="form">
            <h1 className="text-3xl font-bold mb-6">Go Live</h1>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className={labelClasses}>Cover Photo</label>
                <div 
                  className="w-full h-48 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-pulse-orange transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {imagePreview ? (
                    <img src={imagePreview} alt="Event preview" className="w-full h-full object-cover rounded-lg" />
                  ) : (
                    <div className="text-center text-gray-500">
                      <Camera size={40} className="mx-auto" />
                      <p>Upload Image</p>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  className="hidden"
                  accept="image/*"
                  required
                />
              </div>

              <div>
                <label htmlFor="title" className={labelClasses}>Event Title</label>
                <input id="title" type="text" placeholder="e.g., Woodstock Night Market" className={inputClasses} value={formData.title} onChange={handleInputChange} required />
              </div>

              <div>
                <label htmlFor="category" className={labelClasses}>Category</label>
                <select id="category" className={inputClasses} value={formData.category} onChange={handleInputChange} required>
                  {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="description" className={labelClasses}>Description</label>
                <textarea id="description" placeholder="Tell everyone what makes your event special..." rows={4} className={inputClasses} value={formData.description} onChange={handleInputChange} required></textarea>
              </div>
              
              <div>
                <label htmlFor="duration" className={labelClasses}>Duration</label>
                <select id="duration" className={inputClasses} value={formData.duration} onChange={handleInputChange} required>
                    <option>Until 5 PM</option>
                    <option>Until 8 PM</option>
                    <option>All Day</option>
                </select>
              </div>

              <div>
                <label htmlFor="location" className={labelClasses}>Location</label>
                <input id="location" type="text" placeholder="e.g., The Old Biscuit Mill" className={inputClasses} value={formData.location} onChange={handleInputChange} required />
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full bg-pulse-orange text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-lg"
              >
                Start Event
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default GoLive;
