import React, { useState } from 'react';
import { horoscopeAPI } from '../services/api';
import './HoroscopeForm.css';

const HoroscopeForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    birth_time: '',
    place: ''
  });
  const [loading, setLoading] = useState(false);
  const [horoscope, setHoroscope] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setHoroscope(null);

    try {
      const result = await horoscopeAPI.submitBirthDetails(formData);
      if (result.status) {
        setHoroscope(result.horoscope);
      } else {
        setError('Failed to get horoscope. Please try again.');
      }
    } catch (err) {
      setError('Error connecting to server. Please check your connection and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      dob: '',
      birth_time: '',
      place: ''
    });
    setHoroscope(null);
    setError('');
  };

  return (
    <div className="horoscope-form-container">
      <h2>Get Your Horoscope</h2>
      
      {!horoscope ? (
        <form onSubmit={handleSubmit} className="horoscope-form">
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="dob">Date of Birth:</label>
            <input
              type="date"
              id="dob"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="birth_time">Birth Time:</label>
            <input
              type="time"
              id="birth_time"
              name="birth_time"
              value={formData.birth_time}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="place">Birth Place:</label>
            <input
              type="text"
              id="place"
              name="place"
              value={formData.place}
              onChange={handleChange}
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Getting Horoscope...' : 'Get Horoscope'}
          </button>
        </form>
      ) : (
        <div className="horoscope-result">
          <div className="horoscope-content">
            <h3>Your Horoscope</h3>
            <p>{horoscope}</p>
          </div>
          <button onClick={resetForm} className="reset-btn">
            Get Another Horoscope
          </button>
        </div>
      )}
    </div>
  );
};

export default HoroscopeForm;
