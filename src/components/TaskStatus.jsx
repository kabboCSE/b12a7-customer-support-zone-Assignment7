import React from "react";

const TaskStatus = ({
  tasksInProgress,
  onCompleteTask,
  resolvedTasks = [],
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center space-x-2 mb-4">
        <svg
          className="w-6 h-6 text-purple-600"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
            clipRule="evenodd"
          />
        </svg>
        <h3 className="text-lg font-semibold text-gray-900">Task Status</h3>
      </div>

      <p className="text-sm text-gray-500 mb-6">
        Select a ticket to add to Task Status
      </p>

      {/* Tasks in Progress Section */}
      <div className="mb-8">
        <h4 className="font-medium text-gray-900 mb-4 flex items-center space-x-2">
          <span className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></span>
          <span>In Progress ({tasksInProgress.length})</span>
        </h4>

        {tasksInProgress.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
            <svg
              className="w-12 h-12 text-gray-400 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <p className="text-gray-500 text-sm">No tasks in progress yet.</p>
            <p className="text-gray-400 text-xs mt-1">
              Click "Add to Task" on a ticket to get started
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {tasksInProgress.map((task) => (
              <div
                key={task.id}
                className="border border-gray-200 rounded-lg p-4 bg-gradient-to-r from-blue-50 to-purple-50 hover:shadow-md transition-all duration-200"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1 text-sm leading-tight">
                      {task.title}
                    </h4>
                    <div className="flex items-center space-x-2 text-xs text-gray-600">
                      <span className="font-medium">{task.id}</span>
                      <span className="text-gray-400">•</span>
                      <span>{task.customer}</span>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      task.priority === "HIGH PRIORITY"
                        ? "bg-red-100 text-red-700"
                        : task.priority === "MEDIUM PRIORITY"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {task.priority.split(" ")[0]}
                  </span>
                </div>

                <button
                  onClick={() => onCompleteTask(task)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Complete Task</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Resolved Tasks Section */}
      <div>
        <h4 className="font-medium text-gray-900 mb-4 flex items-center space-x-2">
          <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          <span>Resolved Tasks ({resolvedTasks.length})</span>
        </h4>

        {resolvedTasks.length === 0 ? (
          <div className="text-center py-6 bg-green-50 rounded-lg border border-green-200">
            <svg
              className="w-8 h-8 text-green-400 mx-auto mb-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-green-600 text-sm font-medium">
              No resolved tasks yet
            </p>
            <p className="text-green-500 text-xs mt-1">
              Completed tasks will appear here
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {resolvedTasks.map((task) => (
              <div
                key={task.id}
                className="border border-green-200 rounded-lg p-3 bg-green-50"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-medium text-green-800 text-sm">
                      {task.title}
                    </h5>
                    <p className="text-green-600 text-xs">{task.customer}</p>
                  </div>
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskStatus;
