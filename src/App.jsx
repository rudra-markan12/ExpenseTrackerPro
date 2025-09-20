
  // import React from "react";
  // import Navbar from "./components/Navbar";
  // import { useState , useEffect } from "react";
  // import SummaryDashboard from "./components/SummaryDashboard";
  // import ExpenseList from "./components/ExpenseList";
  // import ExpenseForm from "./components/ExpenseForm"; // Wapas add kiya
  // import BudgetSetter from "./components/BudgetSetter";
  // import { Plus, Download, Filter, Calendar } from "lucide-react";
  // import { ThemeProvider } from "./context/ThemeContext";
  // import { api, exportCSV } from "./utils/index";

  // const App = () => {
  //   const [expenses, setExpenses] = useState([]);
  //   const [categories, setCategories] = useState([]);
  //   const [selectedCategory, setSelectedCategory] = useState("");
  //   const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  //   const [budget, setBudget] = useState(null);
  //   const [isFormOpen, setIsFormOpen] = useState(false); // Modal control
  //   const [editingExpense, setEditingExpense] = useState(null);
  //   const [isLoading, setIsLoading] = useState(true);

  //   useEffect(() => {
  //     loadData();
  //   }, []);

  //   useEffect(() => {
  //     loadBudget();
  //   }, [selectedMonth]);

  //   const loadData = async () => {
  //     try {
  //       setIsLoading(true);
  //       const [expensesData, categoriesData] = await Promise.all([
  //         api.expenses.getAll(),
  //         api.categories.getAll(),
  //       ]);
  //       setExpenses(expensesData);
  //       setCategories(categoriesData);
  //     } catch (error) {
  //       console.error("Error loading data:", error);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };

  //   const loadBudget = async () => {
  //     try {
  //       const budgetData = await api.budgets.get(selectedMonth);
  //       setBudget(budgetData);
  //     } catch (error) {
  //       console.error("Error loading budget:", error);
  //     }
  //   };

  //   const filteredExpenses = selectedCategory
  //     ? expenses.filter((expense) => expense.category === selectedCategory)
  //     : expenses;

  //   const handleAddExpense = () => {
  //     setEditingExpense(null); // Naya expense add karne ke liye
  //     setIsFormOpen(true); // Modal ko open karo
  //   };

  //   const handleEditExpense = (expense) => {
  //     setEditingExpense(expense); // Edit mode ke liye
  //     setIsFormOpen(true); // Modal ko open karo
  //   };

  //   const handleExportCSV = () => {
  //     const dataToExport = selectedCategory ? filteredExpenses : expenses;
  //     exportCSV(
  //       dataToExport,
  //       `expenses-${new Date().toISOString().split("T")[0]}.csv`
  //     );
  //   };

  //   const handleSaveExpense = async (expenseData) => {
  //     try {
  //       if (expenseData.id) {
  //         // Update existing expense
  //         await api.expenses.update(expenseData.id, expenseData);
  //       } else {
  //         // Add new expense
  //         await api.expenses.create(expenseData);
  //       }
  //       await loadData(); // Data refresh karo
  //     } catch (error) {
  //       console.error("Error saving expense:", error);
  //     }
  //   };

  //   const months = [
  //     "January",
  //     "February",
  //     "March",
  //     "April",
  //     "May",
  //     "June",
  //     "July",
  //     "August",
  //     "September",
  //     "October",
  //     "November",
  //     "December",
  //   ];

  //   if (isLoading) {
  //     return (
  //       <ThemeProvider>
  //         <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center transition-colors">
  //           <div className="text-center">
  //             <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
  //             <p className="text-gray-600 dark:text-gray-300">Loading...</p>
  //           </div>
  //         </div>
  //       </ThemeProvider>
  //     );
  //   }

  //   return (
  //     <ThemeProvider>
  //       <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
  //         <Navbar />

  //         <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  //           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
  //             <div>
  //               <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
  //                 Expense Dashboard
  //               </h2>
  //               <p className="text-gray-600 dark:text-gray-400 mt-1">
  //                 Track and manage your expenses efficiently
  //               </p>
  //             </div>
  //             <div className="flex flex-wrap gap-3">
  //               <button
  //                 onClick={handleAddExpense}
  //                 className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
  //               >
  //                 <Plus className="h-4 w-4" />
  //                 <span>Add Expense</span>
  //               </button>
  //               <button
  //                 onClick={handleExportCSV}
  //                 className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
  //               >
  //                 <Download className="h-4 w-4" />
  //                 <span>Export CSV</span>
  //               </button>
  //               <BudgetSetter
  //                 selectedMonth={selectedMonth}
  //                 budget={budget}
  //                 onBudgetSet={loadBudget}
  //               />
  //             </div>
  //           </div>

  //           <div className="flex flex-wrap gap-4 mb-8">
  //             <div className="flex items-center space-x-2">
  //               <Filter className="h-5 w-5 text-gray-500 dark:text-gray-400" />
  //               <select
  //                 value={selectedCategory}
  //                 onChange={(e) => setSelectedCategory(e.target.value)}
  //                 className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white transition-colors"
  //               >
  //                 <option value="">All Categories</option>
  //                 {categories.map((category) => (
  //                   <option key={category} value={category}>
  //                     {category}
  //                   </option>
  //                 ))}
  //               </select>
  //             </div>

  //             <div className="flex items-center space-x-2">
  //               <Calendar className="h-5 w-5 text-gray-500 dark:text-gray-400" />
  //               <select
  //                 value={selectedMonth}
  //                 onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
  //                 className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white transition-colors"
  //               >
  //                 {months.map((month, index) => (
  //                   <option key={index} value={index + 1}>
  //                     {month}
  //                   </option>
  //                 ))}
  //               </select>
  //             </div>
  //           </div>

  //           <SummaryDashboard
  //             expenses={expenses}
  //             selectedMonth={selectedMonth}
  //             budget={budget}
  //           />

  //           <ExpenseList
  //             expenses={filteredExpenses}
  //             onEdit={handleEditExpense}
  //             onDelete={() => {}}
  //             onRefresh={loadData}
  //           />

  //           {/* ExpenseForm wapas add kiya */}
  //           <ExpenseForm
  //             isOpen={isFormOpen}
  //             onClose={() => setIsFormOpen(false)}
  //             expense={editingExpense}
  //             onSave={handleSaveExpense}
  //             categories={categories}
  //           />
  //         </main>
  //       </div>
  //     </ThemeProvider>
  //   );
  // };

  // export default App;

  import React from "react";
import Navbar from "./components/Navbar";
import { useState , useEffect } from "react";
import SummaryDashboard from "./components/SummaryDashboard";
import ExpenseList from "./components/ExpenseList";
import ExpenseForm from "./components/ExpenseForm";
import BudgetSetter from "./components/BudgetSetter";
import { Plus, Download, Filter, Calendar } from "lucide-react";
import { ThemeProvider } from "./context/ThemeContext";
import { api, exportCSV } from "./utils/index";

const App = () => {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [budget, setBudget] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    loadBudget();
  }, [selectedMonth]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [expensesData, categoriesData] = await Promise.all([
        api.expenses.getAll(),
        api.categories.getAll(),
      ]);
      console.log("Data loaded:", { expensesData, categoriesData }); // Debug log
      setExpenses(expensesData);
      setCategories(categoriesData);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadBudget = async () => {
    try {
      const budgetData = await api.budgets.get(selectedMonth);
      setBudget(budgetData);
    } catch (error) {
      console.error("Error loading budget:", error);
    }
  };

  const filteredExpenses = selectedCategory
    ? expenses.filter((expense) => expense.category === selectedCategory)
    : expenses;

  const handleAddExpense = () => {
    setEditingExpense(null);
    setIsFormOpen(true);
  };

  const handleEditExpense = (expense) => {
    setEditingExpense(expense);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingExpense(null);
  };

  const handleExportCSV = () => {
    const dataToExport = selectedCategory ? filteredExpenses : expenses;
    exportCSV(
      dataToExport,
      `expenses-${new Date().toISOString().split("T")[0]}.csv`
    );
  };

  const handleSaveExpense = async (expenseData) => {
    try {
      console.log("Saving expense:", expenseData); // Debug log
      
      if (editingExpense && editingExpense.id) {
        // Update existing expense
        console.log("Updating existing expense with ID:", editingExpense.id);
        await api.expenses.update(editingExpense.id, expenseData);
      } else {
        // Add new expense
        console.log("Creating new expense");
        const newExpenseData = {
          ...expenseData,
          id: Date.now() + Math.random(), // Unique ID
          createdAt: new Date().toISOString()
        };
        await api.expenses.create(newExpenseData);
      }
      
      // Data refresh karo
      await loadData();
      console.log("Expense saved and data refreshed");
      
      // Form close karo
      handleCloseForm();
      
      // Success message (optional)
      const message = editingExpense ? "Expense updated successfully!" : "Expense added successfully!";
      console.log(message);
      
    } catch (error) {
      console.error("Error saving expense:", error);
      alert("Failed to save expense. Please try again.");
    }
  };

  const handleDeleteExpense = async (expenseId) => {
    try {
      await api.expenses.delete(expenseId);
      await loadData(); // Refresh data after delete
      console.log("Expense deleted successfully");
    } catch (error) {
      console.error("Error deleting expense:", error);
      alert("Failed to delete expense. Please try again.");
    }
  };

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  if (isLoading) {
    return (
      <ThemeProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center transition-colors">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-300">Loading...</p>
          </div>
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <Navbar />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Expense Dashboard
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Track and manage your expenses efficiently
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleAddExpense}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Expense</span>
              </button>
              <button
                onClick={handleExportCSV}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <Download className="h-4 w-4" />
                <span>Export CSV</span>
              </button>
              <BudgetSetter
                selectedMonth={selectedMonth}
                budget={budget}
                onBudgetSet={loadBudget}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white transition-colors"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white transition-colors"
              >
                {months.map((month, index) => (
                  <option key={index} value={index + 1}>
                    {month}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <SummaryDashboard
            expenses={expenses}
            selectedMonth={selectedMonth}
            budget={budget}
          />

          <ExpenseList
            expenses={filteredExpenses}
            onEdit={handleEditExpense}
            onDelete={handleDeleteExpense}
            onRefresh={loadData}
          />

          <ExpenseForm
            isOpen={isFormOpen}
            onClose={handleCloseForm}
            expense={editingExpense}
            onSave={handleSaveExpense}
            categories={categories}
          />
        </main>
      </div>
    </ThemeProvider>
  );
};

export default App;