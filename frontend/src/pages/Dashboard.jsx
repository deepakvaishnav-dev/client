import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [client, setClient] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userData = JSON.parse(localStorage.getItem('user'));
        setUser(userData);

        // Fetch client profile
        try {
          const clientResponse = await api.get('/clients/me');
          setClient(clientResponse.data);
        } catch (clientError) {
          if (clientError.response?.status !== 404) {
            console.error('Error fetching client profile:', clientError);
          }
          // If 404, no client profile, that's fine
        }

        // Fetch appointments
        try {
          const appointmentsResponse = await api.get('/appointments');
          setAppointments(appointmentsResponse.data);
        } catch (appointmentError) {
          if (appointmentError.response?.status !== 404) {
            console.error('Error fetching appointments:', appointmentError);
          }
          // If 404, no appointments, that's fine
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="text-center">Loading dashboard...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <h1 className="text-3xl font-bold text-gray-800">
        Welcome back, {user?.name}!
      </h1>

      {/* Client Profile Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-lg shadow-md p-6"
      >
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Your Profile</h2>
        {client ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600">Email: {user?.email}</p>
              <p className="text-gray-600">Phone: {client.phone || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-gray-600">Address: {client.address || 'Not provided'}</p>
              <p className="text-gray-600">Company: {client.company || 'Not provided'}</p>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-gray-600 mb-4">
              You haven't set up your client profile yet. Please create one to book appointments.
            </p>
            <Link
              to="/profile"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Create Profile
            </Link>
          </div>
        )}
      </motion.div>

      {/* Recent Appointments */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-lg shadow-md p-6"
      >
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Your Appointments</h2>
        {appointments.length > 0 ? (
          <div className="space-y-4">
            {appointments.slice(0, 5).map((appointment) => (
              <div key={appointment._id} className="border-b pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{appointment.service}</h3>
                    <p className="text-gray-600">
                      {appointment.date} at {appointment.time}
                    </p>
                    <p className="text-sm text-gray-500 capitalize">
                      Status: {appointment.status}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            <Link
              to="/bookings"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              View all appointments →
            </Link>
          </div>
        ) : (
          <div>
            <p className="text-gray-600 mb-4">You have no appointments yet.</p>
            <Link
              to="/"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Book Your First Appointment
            </Link>
          </div>
        )}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <Link
          to="/bookings"
          className="bg-blue-600 text-white p-6 rounded-lg hover:bg-blue-700 transition-colors text-center"
        >
          <h3 className="text-xl font-semibold mb-2">View Bookings</h3>
          <p>Manage your appointments</p>
        </Link>
        <Link
          to="/"
          className="bg-green-600 text-white p-6 rounded-lg hover:bg-green-700 transition-colors text-center"
        >
          <h3 className="text-xl font-semibold mb-2">Book New</h3>
          <p>Schedule a consultation</p>
        </Link>
        {user?.role === 'admin' && (
          <Link
            to="/admin"
            className="bg-purple-600 text-white p-6 rounded-lg hover:bg-purple-700 transition-colors text-center"
          >
            <h3 className="text-xl font-semibold mb-2">Admin Panel</h3>
            <p>Manage clients & rates</p>
          </Link>
        )}
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
