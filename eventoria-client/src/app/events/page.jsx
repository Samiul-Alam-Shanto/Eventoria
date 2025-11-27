"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { FaSearch, FaFilter, FaSadTear } from "react-icons/fa";
import EventCard from "@/components/EventCard";

const fetchEvents = async (searchTerm) => {
  const { data } = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/events?search=${searchTerm || ""}`
  );
  return data;
};

const EventsPage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const {
    data: events = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["events", search],
    queryFn: () => fetchEvents(search),
    staleTime: 0,
    refetchOnWindowFocus: true,
  });

  const filteredEvents = useMemo(() => {
    if (!events) return [];

    return events.filter((event) => {
      if (category === "All") return true;
      return event.category === category;
    });
  }, [events, category]);

  const categories = [
    "All",
    "Music",
    "Technology",
    "Art",
    "Business",
    "Sports",
    "Workshop",
    "Fashion",
  ];

  return (
    <div className="min-h-screen bg-black pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Exclusive <span className="text-primary">Events</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
          Discover the most astonishing gatherings, conferences, and parties
          happening around the globe.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center max-w-4xl mx-auto">
          <div className="relative w-full md:w-2/3 group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FaSearch className="text-gray-500 group-focus-within:text-primary transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search events by title..."
              className="input w-full pl-12 bg-[#121212] border border-white/10 focus:border-primary text-white h-14 rounded-full shadow-lg transition-all placeholder-gray-600"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="dropdown dropdown-end w-full md:w-auto">
            <div
              tabIndex={0}
              role="button"
              className="btn h-14 px-8 bg-[#121212] border border-white/10 text-white hover:bg-white/10 hover:border-primary rounded-full w-full flex items-center justify-between gap-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <FaFilter className="text-primary" />
                <span>{category}</span>
              </div>
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content z-10 menu p-2 shadow-2xl bg-[#0f0f0f] border border-white/10 rounded-2xl w-52 mt-2 max-h-80 overflow-y-auto"
            >
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    className={`py-3 font-medium ${
                      category === cat
                        ? "text-primary bg-white/5"
                        : "text-gray-300 hover:text-white"
                    }`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <div
                key={n}
                className="flex flex-col gap-4 p-4 border border-white/5 rounded-3xl"
              >
                <div className="skeleton h-64 w-full rounded-2xl bg-white/5"></div>
                <div className="skeleton h-6 w-2/3 bg-white/5"></div>
                <div className="skeleton h-4 w-full bg-white/5"></div>
              </div>
            ))}
          </div>
        )}

        {isError && (
          <div className="text-center py-20 bg-error/5 border border-error/20 rounded-3xl">
            <h3 className="text-2xl text-error font-bold mb-2">
              Network Error
            </h3>
            <p className="text-gray-400">
              Failed to load events. Please ensure the backend is running.
            </p>
          </div>
        )}

        {!isLoading && !isError && filteredEvents.length === 0 && (
          <div className="text-center py-32 bg-white/5 rounded-3xl border border-white/5 flex flex-col items-center justify-center">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
              <FaSadTear className="text-4xl text-gray-500" />
            </div>
            <h3 className="text-2xl text-white font-bold mb-2">
              No Events Found
            </h3>
            <p className="text-gray-500 max-w-md">
              `We couldn&apos;t find any events matching `{search}` in the `
              {category}` category.`
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="mt-6 btn btn-link text-primary no-underline hover:opacity-80"
            >
              Clear all filters
            </button>
          </div>
        )}

        {!isLoading && !isError && filteredEvents.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsPage;
