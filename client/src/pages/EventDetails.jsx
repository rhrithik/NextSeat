import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({
    customerName: "",
    customerEmail: "",
    numberOfTickets: 1,
  });

  const refreshDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/events/${id}`
      );
      setEvent(response.data);
    } catch (error) {
      console.error("Error fetching event:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/events/${id}`
      );
      setEvent(response.data);
    } catch (error) {
      console.error("Error fetching event:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/bookings", {
        eventId: id,
        ...booking,
      });
      navigate(`/booking-confirmation/${response.data._id}`);
    } catch (error) {
      alert(error.response?.data?.message || "Booking failed");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!event) {
    return <div className="text-center mt-8">Event not found</div>;
  }

  return (
    <div className="mx-auto h-screen px-4 py-8 text-black bg-indigo-50">
      <div className="rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-4">{event.title}</h1>
        <p className="text-gray-600 mb-6">{event.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded p-10">
          <div>
            <h3 className="text-xl font-semibold mb-4">Event Details</h3>
            <div className="space-y-2">
              <p>
                <span className="font-semibold">Date:</span>{" "}
                {new Date(event.date).toLocaleDateString()}
              </p>
              <p>
                <span className="font-semibold">Venue:</span> {event.venue}
              </p>
              <p>
                <span className="font-semibold">Price:</span> ${event.price}
              </p>
              <p>
                <span className="font-semibold">Available Seats:</span>{" "}
                {event.availableSeats}
              </p>
            </div>
            <div className="flex flex-col gap-3 items-center">
              <button className="text-white mt-10 w-[35%]" onClick={refreshDetails}>
                Refresh to Check Ticket Availability
              </button>
              <button
                onClick={() => navigate("/")}
                className="mb-6 text-white mt-10"
              >
                ← Back to Events
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Book Tickets</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  name="customerName"
                  value={booking.customerName}
                  onChange={handleInputChange}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="customerEmail"
                  value={booking.customerEmail}
                  onChange={handleInputChange}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Number of Tickets
                </label>
                <input
                  type="number"
                  name="numberOfTickets"
                  value={booking.numberOfTickets}
                  onChange={handleInputChange}
                  min="1"
                  max={event.availableSeats}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="bg-gray-100 p-4 rounded-lg">
                <p className="text-lg font-semibold">
                  Total: ${event.price * booking.numberOfTickets}
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors"
                disabled={event.availableSeats === 0}
              >
                {event.availableSeats === 0 ? "Sold Out" : "Book Tickets"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
