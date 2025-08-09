import React from 'react';
import { useNavigate } from 'react-router-dom';

const EventCard = ({ event }) => {
  const navigate = useNavigate();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow`+(event.availableSeats===0?"opacity-10":"")}>
      {event.image && (
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-48 object-cover"
        />
      )}
      
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-800">{event.title}</h3>
        <p className="text-gray-600 mb-4">{event.description}</p>
        
        <div className="space-y-2 mb-4">
          <p className="text-sm text-gray-500">
            <span className="font-semibold">Date:</span> {formatDate(event.date)}
          </p>
          <p className="text-sm text-gray-500">
            <span className="font-semibold">Venue:</span> {event.venue}
          </p>
          <p className="text-sm text-gray-500">
            <span className="font-semibold">Available Seats:</span> {event.availableSeats}
          </p>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-blue-600">${event.price}</span>
          <button
            onClick={() => navigate(`/event/${event._id}`)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
            disabled={event.availableSeats===0}
          >
            {event.availableSeats===0?"Sold Out":"Book Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
