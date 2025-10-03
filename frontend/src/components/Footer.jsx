import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-800 text-white py-8 mt-16"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Garg Consultant</h3>
            <p className="text-gray-300">
              Professional financial consulting services for individuals and businesses.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Financial Planning</li>
              <li>Investment Advisory</li>
              <li>Tax Consulting</li>
              <li>Business Consulting</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <p className="text-gray-300">
              Email: info@gargconsultant.com<br />
              Phone: (123) 456-7890<br />
              Address: 123 Finance St, Business City, BC 12345
            </p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2023 Garg Consultant. All rights reserved.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
