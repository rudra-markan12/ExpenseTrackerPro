import React from "react";
import {
  DollarSign,
  TrendingUp,
  Calendar,
  AlertTriangle,
  PieChart,
} from "lucide-react";
const SummaryDashboard = ({ expenses, selectedMonth, budget }) => {
  const currentMonthExpenses = expenses.filter((expense) => {
    const expenseMonth = new Date(expense.date).getMonth() + 1;
    return expenseMonth === selectedMonth;
  });

  const totalAmount = currentMonthExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );
  const categoryTotals = currentMonthExpenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const budgetExceeded = budget && totalAmount > budget.amount;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-colors">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Expenses
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              ${totalAmount.toFixed(2)}
            </p>
          </div>
          <DollarSign className="h-12 w-12 text-blue-600 dark:text-blue-400" />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-colors">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Transactions
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {currentMonthExpenses.length}
            </p>
          </div>
          <TrendingUp className="h-12 w-12 text-green-600 dark:text-green-400" />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-colors">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Budget</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              ${budget ? budget.amount.toFixed(2) : "0.00"}
            </p>
          </div>
          <Calendar className="h-12 w-12 text-purple-600 dark:text-purple-400" />
        </div>
        {budgetExceeded && (
          <div className="flex items-center mt-2 text-red-600 dark:text-red-400">
            <AlertTriangle className="h-4 w-4 mr-1" />
            <span className="text-xs">Budget exceeded!</span>
          </div>
        )}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-colors">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Categories
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {Object.keys(categoryTotals).length}
            </p>
          </div>
          <PieChart className="h-12 w-12 text-orange-600 dark:text-orange-400" />
        </div>
      </div>
    </div>
  );
};

export default SummaryDashboard;
