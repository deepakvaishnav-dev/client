import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../api/axios';

const AdminDashboard = () => {
  const [clients, setClients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [rates, setRates] = useState([]);
  const [activeTab, setActiveTab] = useState('clients');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [clientsRes, appointmentsRes, ratesRes] = await Promise.all([
        api.get('/clients'),
        api.get('/appointments'),
        api.get('/rates'),
      ]);

      setClients(clientsRes.data);
      setAppointments(appointmentsRes.data);
      setRates(ratesRes.data);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const updateAppointmentStatus = async (id, status) => {
    try {
      await api.put(`/appointments/${id}`, { status });
      fetchData(); // Refresh data
    } catch (err) {
      setError('Failed to update appointment');
    }
  };

  const updateRate = async (id, updates) => {
    try {
      await api.put(`/rates/${id}`, updates);
      fetchData(); // Refresh data
    } catch (err) {
      setError('Failed to update rate');
    }
  };

  if (loading) {
    return <div className="text-center">Loading admin dashboard...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Tabs */}
      <div className="flex space-x-4 border-b">
        {['clients', 'appointments', 'rates'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 capitalize ${
              activeTab === tab
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Clients Tab */}
      {activeTab === 'clients' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-semibold">Clients ({clients.length})</h2>
          {clients.map((client) => (
            <div key={client._id} className="bg-white rounded-lg shadow p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{client.user.name}</h3>
                  <p className="text-gray-600">{client.user.email}</p>
                  <p className="text-sm text-gray-500">
                    Phone: {client.phone || 'N/A'} | Company: {client.company || 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {/* Appointments Tab */}
      {activeTab === 'appointments' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-semibold">All Appointments ({appointments.length})</h2>
          {appointments.map((appointment) => (
            <div key={appointment._id} className="bg-white rounded-lg shadow p-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold">{appointment.service}</h3>
                  <p className="text-gray-600">
                    Client: {appointment.client.user.name} ({appointment.client.user.email})
                  </p>
                  <p className="text-gray-600">
                    {appointment.date} at {appointment.time}
                  </p>
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      appointment.status === 'confirmed'
                        ? 'bg-green-100 text-green-800'
                        : appointment.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : appointment.status === 'completed'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {appointment.status}
                  </span>
                </div>
                <div className="flex space-x-2">
                  {appointment.status === 'pending' && (
                    <button
                      onClick={() => updateAppointmentStatus(appointment._id, 'confirmed')}
                      className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                    >
                      Confirm
                    </button>
                  )}
                  {appointment.status === 'confirmed' && (
                    <button
                      onClick={() => updateAppointmentStatus(appointment._id, 'completed')}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                    >
                      Complete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {/* Rates Tab */}
      {activeTab === 'rates' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-semibold">Service Rates ({rates.length})</h2>
          {rates.map((rate) => (
            <div key={rate._id} className="bg-white rounded-lg shadow p-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold">{rate.service}</h3>
                  <p className="text-gray-600">{rate.description}</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {rate.currency} {rate.price}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={rate.active}
                      onChange={(e) => updateRate(rate._id, { active: e.target.checked })}
                      className="mr-2"
                    />
                    Active
                  </label>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default AdminDashboard;
