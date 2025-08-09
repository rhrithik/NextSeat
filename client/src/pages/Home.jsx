import React, { useState, useEffect } from "react";
import EventCard from "../components/EventCard";
import axios from "axios";

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/events");
        const data = response.data;
        const updatedEvents = data.filter((event) =>
          (event.title.toLowerCase().includes(search.toLowerCase()) && new Date(event.date).getTime()>=Date.now())
        );
        setEvents(updatedEvents);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetch();
  }, [search]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/events");
      const filter = response.data.filter(event=>new Date(event.date).getTime()>=Date.now());
      setEvents(filter);
    } catch (error) {
      console.error("Error fetching events:", error);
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

  return (
    <div className="min-h-screen bg-indigo-50 pb-5">
      {/* Header */}

      <div className="mb-8 pt-5">
        <div className="flex flex-col text-left justify-between items-left mx-10 mb-6">
          <div className="flex flex-row justify-between">
            <h2 className="text-3xl font-bold text-gray-800">
              Tickets on sale now!
            </h2>

            <input
              type="text"
              className="border border-gray-400 rounded w-[20%] p-1 text-gray-600 px-2"
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">
            {events.length === 0 ? (
              <p className="text-black">No events found.</p>
            ) : (
              events.map((event) => <EventCard key={event._id} event={event} />)
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
