import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

function SpaceBookingPage() {
  const { token } = useAuth();
  const [form, setForm] = useState({ spaceId: '', date: '', startTime: '', endTime: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    try {
      // Send the booking to the backend!
      await axios.post(
        `${import.meta.env.VITE_API_URL}/booking`, 
        form, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setSuccess('Booking requested successfully!');
      setForm({ spaceId: '', date: '', startTime: '', endTime: '' }); // Reset form
    } catch (err) {
      // Catch the 409 Conflict from our backend!
      if (err.response?.status === 409) {
        setError('⚠️ Conflict: This space is already booked for that time.');
      } else {
        setError('Failed to book space. Please try again.');
      }
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Book a Study Space</h1>
      
      {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>}
      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Select Room</label>
          <select 
            name="spaceId" 
            value={form.spaceId} 
            onChange={handleChange} 
            required
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="">-- Choose a space --</option>
            <option value="1">Room A (4 seats)</option>
            <option value="2">Room B (8 seats)</option>
            <option value="3">Quiet Zone (1 seat)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Date</label>
          <input 
            type="date" 
            name="date" 
            value={form.date} 
            onChange={handleChange} 
            required
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Start Time</label>
            <input 
              type="time" 
              name="startTime" 
              value={form.startTime} 
              onChange={handleChange} 
              required
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">End Time</label>
            <input 
              type="time" 
              name="endTime" 
              value={form.endTime} 
              onChange={handleChange} 
              required
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            />
          </div>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition">
          Request Booking
        </button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;