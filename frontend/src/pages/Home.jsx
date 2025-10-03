import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import BookingForm from '../components/BookingForm';
import api from '../api/axios';

const Home = () => {
  const [rates, setRates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await api.get('/rates');
        setRates(response.data);
      } catch (error) {
        console.error('Error fetching rates:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRates();
  }, []);

  const handleBookingSuccess = () => {
    alert('Appointment booked successfully! Check your email for confirmation.');
  };

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to Garg Consultant
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          Professional financial consulting services to help you achieve your financial goals.
        </p>
        <div className="space-x-4">
          <Link
            to="/signup"
            className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-colors"
          >
            Login
          </Link>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Our Services
        </h2>
        {loading ? (
          <div className="text-center">Loading services...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {rates.map((rate) => (
              <ServiceCard
                key={rate._id}
                service={rate.service}
                description={rate.description}
                price={rate.price}
                currency={rate.currency}
              />
            ))}
          </div>
        )}
      </motion.section>

      {/* Booking Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Book Your Consultation
        </h2>
        {localStorage.getItem('token') ? (
          <BookingForm onBookingSuccess={handleBookingSuccess} />
        ) : (
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <p className="text-gray-600 mb-4">
              Please login to book an appointment.
            </p>
            <Link
              to="/login"
              className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition-colors"
            >
              Login
            </Link>
          </div>
        )}
      </motion.section>

      {/* About Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold mb-8 text-gray-800">
          About Mr. Deepak Garg
        </h2>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-600 mb-6">
            With over 15 years of experience in financial consulting, Mr. Deepak Garg has helped
            numerous individuals and businesses achieve their financial objectives. His expertise
            spans across investment planning, tax optimization, and business financial management.
          </p>
          <p className="text-lg text-gray-600">
            At Garg Consultant, we believe in personalized service and building long-term
            relationships with our clients to ensure their financial success.
          </p>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
