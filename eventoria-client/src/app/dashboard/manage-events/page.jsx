"use client";

import { useSession } from "next-auth/react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import {
  FaTrash,
  FaEye,
  FaExclamationTriangle,
  FaPlusCircle,
} from "react-icons/fa";

const ManageEventsPage = () => {
  const { data: session, status } = useSession();
  const queryClient = useQueryClient();

  const fetchMyEvents = async (email) => {
    if (!email) return [];
    const { data } = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/events?organizer=${email}`
    );
    return data;
  };
  const {
    data: events = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["my-events", session?.user?.email],
    queryFn: () => fetchMyEvents(session?.user?.email),
    enabled: !!session?.user?.email,
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`, {
        data: { email: session?.user?.email },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["my-events"]);
      toast.success("Event deleted successfully");
    },
    onError: (error) => {
      toast.error("Failed to delete event");
    },
  });

  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Event?",
      text: "This action cannot be undone.",
      icon: "warning",
      background: "#1a1a1a",
      color: "#fff",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteMutation.mutate(id);
      }
    });
  };

  if (status === "loading" || isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <span className="loading loading-bars loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-24 px-4 sm:px-8">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-xs">
              Organizer Dashboard
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-white mt-2">
              My Events
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Manage the events you have published.
            </p>
          </div>
          <div className="badge badge-primary badge-outline p-4 font-bold">
            My Total: {events.length}
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10 shadow-2xl bg-[#0f0f0f]">
          {isError ? (
            <div className="p-10 text-center text-error font-bold">
              Failed to load your events.
            </div>
          ) : events.length === 0 ? (
            <div className="py-24 px-6 text-center flex flex-col items-center justify-center bg-linear-to-b from-[#121212] to-black">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10">
                <FaExclamationTriangle className="text-3xl text-gray-500" />
              </div>
              <h3 className="text-2xl text-white font-bold mb-2">
                No Events Published Yet
              </h3>
              <p className="text-gray-500 mb-8 max-w-sm">
                You haven&apos;t organized any events yet. Create your first
                event to see it listed here.
              </p>
              <Link href="/dashboard/add-event">
                <button className="btn btn-primary h-12 px-8 rounded-full font-bold text-black shadow-lg hover:shadow-primary/30 hover:scale-105 transition-all flex items-center gap-2">
                  <FaPlusCircle /> Create First Event
                </button>
              </Link>
            </div>
          ) : (
            <table className="table w-full min-w-[800px]">
              <thead className="bg-white/5 text-gray-400 uppercase text-xs border-b border-white/10 h-16">
                <tr>
                  <th className="pl-6">Event</th>
                  <th>Price</th>
                  <th>Priority</th>
                  <th>Date</th>
                  <th className="text-right pr-6">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {events.map((event) => (
                  <tr
                    key={event._id}
                    className="hover:bg-white/5 transition-colors border-b border-white/5 last:border-none group"
                  >
                    <td className="pl-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="avatar">
                          <div className="w-12 h-12 rounded-xl bg-white/10 relative overflow-hidden">
                            <Image
                              src={
                                event.image ||
                                "https://i.ibb.co/tq4s22K/user-placeholder.png"
                              }
                              alt="img"
                              fill
                              className="object-cover"
                            />
                          </div>
                        </div>
                        <div>
                          <div className="font-bold text-white group-hover:text-primary transition-colors">
                            {event.title}
                          </div>
                          <div className="text-xs text-gray-500 truncate max-w-[150px]">
                            {event.category || "General"}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="font-mono text-secondary font-bold">
                      ${event.price}
                    </td>
                    <td>
                      <span
                        className={`badge border-0 font-bold text-xs p-3 ${
                          event.priority === "High"
                            ? "bg-error/10 text-error"
                            : event.priority === "Medium"
                            ? "bg-warning/10 text-warning"
                            : "bg-success/10 text-success"
                        }`}
                      >
                        {event.priority}
                      </span>
                    </td>
                    <td className="text-gray-400">{event.date}</td>

                    <td className="text-right pr-6">
                      <div className="flex justify-end gap-2">
                        <Link href={`/events/${event._id}`}>
                          <button
                            className="btn btn-sm btn-square btn-ghost text-blue-400 hover:bg-blue-400/10 tooltip"
                            data-tip="View Details"
                          >
                            <FaEye />
                          </button>
                        </Link>

                        <button
                          onClick={() => handleDelete(event._id)}
                          className="btn btn-sm btn-square btn-ghost text-red-500 hover:bg-red-500/10 tooltip tooltip-left"
                          data-tip="Delete Event"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageEventsPage;
