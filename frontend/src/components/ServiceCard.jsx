import { motion } from 'framer-motion';

const ServiceCard = ({ service, description, price, currency = 'USD' }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
    >
      <h3 className="text-xl font-semibold mb-2 text-gray-800">{service}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="text-2xl font-bold text-blue-600">
        {currency} {price}
      </div>
    </motion.div>
  );
};

export default ServiceCard;
