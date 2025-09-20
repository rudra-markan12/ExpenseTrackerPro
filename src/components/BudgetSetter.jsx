import React from "react";
import { useState, useEffect } from "react";
import { Calendar } from "lucide-react";
import Modal from "./Modal";
const BudgetSetter = ({ selectedMonth, budget, onBudgetSet }) => {
  const [budgetAmount, setBudgetAmount] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (budget) {
      setBudgetAmount(budget.amount.toString());
    }
  }, [budget]);

  const handleSubmit = async () => {
    if (!budgetAmount || parseFloat(budgetAmount) <= 0) {
      alert("Please enter a valid budget amount");
      return;
    }

    try {
      await api.budgets.set(selectedMonth, parseFloat(budgetAmount));
      onBudgetSet();
      setIsOpen(false);
    } catch (error) {
      console.error("Error setting budget:", error);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
      >
        <Calendar className="h-4 w-4" />
        <span>Set Budget</span>
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Set Monthly Budget"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Budget Amount for Month {selectedMonth}
            </label>
            <input
              type="number"
              step="0.01"
              value={budgetAmount}
              onChange={(e) => setBudgetAmount(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white transition-colors"
              placeholder="Enter budget amount"
            />
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Set Budget
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default BudgetSetter;
