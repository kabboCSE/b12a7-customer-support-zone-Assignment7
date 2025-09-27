// export default App;
import React, { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Import Components
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import TicketCard from "./components/TicketCard";
import TaskStatus from "./components/TaskStatus";
import Footer from "./components/Footer";

const App = () => {
  // State Management
  const [tickets, setTickets] = useState([]);
  const [tasksInProgress, setTasksInProgress] = useState([]);
  const [resolvedTasks, setResolvedTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load tickets data from JSON file
  useEffect(() => {
    const loadTickets = async () => {
      try {
        const response = await fetch("/tickets.json");
        const data = await response.json();
        setTickets(data);
        setLoading(false);
      } catch (error) {
        console.error("Error loading tickets:", error);
        toast.error("Failed to load tickets");
        setLoading(false);
      }
    };

    loadTickets();
  }, []);

  // Add ticket to task status
  const handleAddToTask = (ticket) => {
    const isAlreadyInTask = tasksInProgress.some(
      (task) => task.id === ticket.id
    );

    if (!isAlreadyInTask) {
      setTasksInProgress((prev) => [...prev, ticket]);
      toast.success(`${ticket.title} added to Task Status!`, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    }
  };

  // Complete a task
  const handleCompleteTask = (task) => {
    // Remove from in-progress
    setTasksInProgress((prev) => prev.filter((t) => t.id !== task.id));

    // Add to resolved
    setResolvedTasks((prev) => [...prev, task]);

    // Remove from customer tickets
    setTickets((prev) => prev.filter((t) => t.id !== task.id));

    toast.success(`${task.title} completed and resolved!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  };

  // Check if ticket is already in task
  const isTicketInTask = (ticketId) => {
    return tasksInProgress.some((task) => task.id === ticketId);
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading tickets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Banner with Statistics */}
      <Banner
        inProgressCount={tasksInProgress.length}
        resolvedCount={resolvedTasks.length}
      />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Customer Tickets Section - Left Side */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Customer Tickets
              </h2>
              {/* <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">Total tickets:</span>
                <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm font-medium">
                  {tickets.length}
                </span>
              </div> */}
            </div>

            {tickets.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-200">
                <svg
                  className="w-16 h-16 text-gray-400 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No tickets available
                </h3>
                <p className="text-gray-500">All tickets have been resolved!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tickets.map((ticket) => (
                  <TicketCard
                    key={ticket.id}
                    ticket={ticket}
                    onAddToTask={handleAddToTask}
                    isInTask={isTicketInTask(ticket.id)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Task Status Section - Right Side */}
          <div className="lg:col-span-1">
            <TaskStatus
              tasksInProgress={tasksInProgress}
              resolvedTasks={resolvedTasks}
              onCompleteTask={handleCompleteTask}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />

      {/* Toast Container for Notifications */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
};

export default App;
