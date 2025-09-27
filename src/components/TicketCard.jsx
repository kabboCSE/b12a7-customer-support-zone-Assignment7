// import React from "react";

// const TicketCard = ({ ticket, onAddToTask, isInTask }) => {
//   const getPriorityColor = (priority) => {
//     switch (priority) {
//       case "HIGH PRIORITY":
//         return "bg-red-100 text-red-800 border-red-200";
//       case "MEDIUM PRIORITY":
//         return "bg-yellow-100 text-yellow-800 border-yellow-200";
//       case "LOW PRIORITY":
//         return "bg-green-100 text-green-800 border-green-200";
//       default:
//         return "bg-gray-100 text-gray-800 border-gray-200";
//     }
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Open":
//         return "bg-green-500";
//       case "In-Progress":
//         return "bg-yellow-500";
//       default:
//         return "bg-gray-500";
//     }
//   };

//   const getPriorityIcon = (priority) => {
//     switch (priority) {
//       case "HIGH PRIORITY":
//         return "🔴";
//       case "MEDIUM PRIORITY":
//         return "🟡";
//       case "LOW PRIORITY":
//         return "🟢";
//       default:
//         return "⚪";
//     }
//   };

//   return (
//     <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
//       {/* Header with Status and Priority */}
//       <div className="flex justify-between items-start mb-4">
//         <div className="flex items-center space-x-2">
//           <div
//             className={`w-3 h-3 rounded-full ${getStatusColor(
//               ticket.status
//             )} animate-pulse`}
//           ></div>
//           <span className="text-sm text-green-600 font-medium">
//             {ticket.status}
//           </span>
//         </div>
//         <span
//           className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(
//             ticket.priority
//           )}`}
//         >
//           {getPriorityIcon(ticket.priority)} {ticket.priority}
//         </span>
//       </div>

//       {/* Ticket Title */}
//       <h3 className="font-semibold text-gray-900 mb-2 text-lg leading-tight hover:text-purple-600 transition duration-200">
//         {ticket.title}
//       </h3>

//       {/* Description */}
//       <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
//         {ticket.description}
//       </p>

//       {/* Footer with Ticket Info and Actions */}
//       <div className="flex justify-between items-center text-sm text-gray-500 border-t pt-4">
//         <div className="flex flex-col space-y-1">
//           <div className="flex items-center space-x-2">
//             <span className="font-medium text-purple-600">{ticket.id}</span>
//             <span className="text-gray-300">•</span>
//             <span className="font-medium">{ticket.customer}</span>
//           </div>
//           <div className="flex items-center space-x-1 text-xs">
//             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//               <path
//                 fillRule="evenodd"
//                 d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
//                 clipRule="evenodd"
//               />
//             </svg>
//             <span>{ticket.createdAt}</span>
//           </div>
//         </div>

//         <button
//           onClick={() => onAddToTask(ticket)}
//           disabled={isInTask}
//           className={`px-4 py-2 rounded-md text-xs font-medium transition-all duration-200 ${
//             isInTask
//               ? "bg-gray-100 text-gray-400 cursor-not-allowed opacity-50"
//               : "bg-purple-100 text-purple-700 hover:bg-purple-200 hover:text-purple-800 transform hover:scale-105"
//           }`}
//         >
//           {isInTask ? (
//             <span className="flex items-center space-x-1">
//               <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//                 <path
//                   fillRule="evenodd"
//                   d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                   clipRule="evenodd"
//                 />
//               </svg>
//               <span>In Task</span>
//             </span>
//           ) : (
//             <span className="flex items-center space-x-1">
//               <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//                 <path
//                   fillRule="evenodd"
//                   d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
//                   clipRule="evenodd"
//                 />
//               </svg>
//               <span>Add to Task</span>
//             </span>
//           )}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default TicketCard;

import React from "react";

const TicketCard = ({ ticket, onAddToTask, isInTask }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "Open":
        return "bg-green-500 text-green-600";
      case "In-Progress":
        return "bg-yellow-500 text-yellow-600";
      case "Close":
        return "bg-gray-500 text-gray-600";
      default:
        return "bg-gray-500 text-gray-600";
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "HIGH PRIORITY":
        return "🔴";
      case "MEDIUM PRIORITY":
        return "🟡";
      case "LOW PRIORITY":
        return "🟢";
      default:
        return "⚪";
    }
  };

  const getPriorityTextColor = (priority) => {
    switch (priority) {
      case "HIGH PRIORITY":
        return "text-red-600 font-bold";
      case "MEDIUM PRIORITY":
        return "text-yellow-600 font-bold";
      case "LOW PRIORITY":
        return "text-green-600 font-bold";
      default:
        return "text-gray-600";
    }
  };

  const handleCardClick = () => {
    if (!isInTask) {
      onAddToTask(ticket);
    }
  };

  return (
    <div
      className={`bg-white rounded-lg border border-gray-200 p-6 transition-all duration-300 transform ${
        isInTask
          ? "opacity-60 cursor-not-allowed"
          : "hover:shadow-lg hover:-translate-y-1 cursor-pointer"
      }`}
      onClick={handleCardClick}
    >
      {/* Header with Title and Status on same line */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-semibold text-gray-900 text-lg leading-tight hover:text-purple-600 transition duration-200">
          {ticket.title}
        </h3>
        <div className="flex items-center space-x-2">
          <div
            className={`w-3 h-3 rounded-full ${
              getStatusColor(ticket.status).split(" ")[0]
            } animate-pulse`}
          ></div>
          <span
            className={`text-sm font-medium ${
              getStatusColor(ticket.status).split(" ")[1]
            }`}
          >
            {ticket.status}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
        {ticket.description}
      </p>

      {/* Footer with all ticket info on same line */}
      <div className="flex justify-between items-center text-sm text-gray-500 pt-4">
        <div className="flex items-center space-x-2 text-xs">
          <span className="font-medium text-purple-600">{ticket.id}</span>
          <span className="text-gray-300">•</span>
          <span className={getPriorityTextColor(ticket.priority)}>
            {getPriorityIcon(ticket.priority)} {ticket.priority}
          </span>
          <span className="text-gray-300">•</span>
          <span className="font-medium">{ticket.customer}</span>
          <span className="text-gray-300">•</span>
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                clipRule="evenodd"
              />
            </svg>
            <span>{ticket.createdAt}</span>
          </div>
        </div>

        {/* Status Indicator for added to task */}
        {isInTask && (
          <div className="flex items-center space-x-1 text-green-600">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-xs font-medium">Added to Task</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketCard;
