import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const BookingConfirmation = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooking();
  }, [id]);

  const fetchBooking = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/bookings/${id}`);
      setBooking(response.data);
    } catch (error) {
      console.error('Error fetching booking:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!booking) {
    return <div className="text-center mt-8">Booking not found</div>;
  }

  return (
    <div className="h-screen px-4 py-8 bg-indigo-100">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <div className="text-green-500 text-6xl mb-4">✓</div>
          <h1 className="text-3xl font-bold text-green-600">Booking Confirmed!</h1>
        </div>
        
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Booking Details</h3>
          <div className="bg-gray-100 p-4 rounded-lg text-black">
            <p><span className="font-semibold">Booking ID:</span> {booking._id}</p>
            <p><span className="font-semibold">Event:</span> {booking.eventId.title}</p>
            <p><span className="font-semibold">Customer:</span> {booking.customerName}</p>
            <p><span className="font-semibold">Email:</span> {booking.customerEmail}</p>
            <p><span className="font-semibold">Tickets:</span> {booking.numberOfTickets}</p>
            <p><span className="font-semibold">Total Amount:</span> ${booking.totalAmount}</p>
            <p><span className="font-semibold">Booking Date:</span> {new Date(booking.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
        
        <div className="text-center mt-8">
          <button
            onClick={() => navigate('/')}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Book More Tickets
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;
