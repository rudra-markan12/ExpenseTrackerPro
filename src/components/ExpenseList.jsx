import React from "react";
import { useState } from "react";
import { Edit2, Trash2 } from "lucide-react";
const ExpenseList = ({ expenses, onEdit, onDelete, onRefresh }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(expenses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentExpenses = expenses.slice(startIndex, startIndex + itemsPerPage);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      try {
        await api.expenses.delete(id);
        onRefresh();
      } catch (error) {
        console.error("Error deleting expense:", error);
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-colors">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        Recent Expenses
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b dark:border-gray-700">
              <th className="text-left py-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                Description
              </th>
              <th className="text-left py-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                Amount
              </th>
              <th className="text-left py-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                Category
              </th>
              <th className="text-left py-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                Date
              </th>
              <th className="text-left py-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {currentExpenses.map((expense) => (
              <tr
                key={expense.id}
                className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <td className="py-3 text-gray-900 dark:text-white">
                  {expense.description}
                </td>
                <td className="py-3 text-gray-900 dark:text-white font-medium">
                  ${expense.amount.toFixed(2)}
                </td>
                <td className="py-3">
                  <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs">
                    {expense.category}
                  </span>
                </td>
                <td className="py-3 text-gray-600 dark:text-gray-400">
                  {expense.date}
                </td>
                <td className="py-3">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onEdit(expense)}
                      className="p-1 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900 rounded transition-colors"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(expense.id)}
                      className="p-1 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900 rounded transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center mt-4 space-x-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                currentPage === page
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
export default ExpenseList;
