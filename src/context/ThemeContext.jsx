// import React, { useState, useEffect, createContext, useContext } from "react";
// import exportCSV from "../utils/exportCSV";
// import {
//   Plus,
//   Edit2,
//   Trash2,
//   Download,
//   DollarSign,
//   TrendingUp,
//   Calendar,
//   Filter,
//   Moon,
//   Sun,
//   PieChart,
//   AlertTriangle,
//   Check,
//   X,
// } from "lucide-react";

// // Context for theme management
// const ThemeContext = createContext();

// const ThemeProvider = ({ children }) => {
//   const [isDark, setIsDark] = useState(false);

//   const toggleTheme = () => {
//     setIsDark(!isDark);
//   };

//   return (
//     <ThemeContext.Provider value={{ isDark, toggleTheme }}>
//       <div className={isDark ? "dark" : ""}>{children}</div>
//     </ThemeContext.Provider>
//   );
// };

// const useTheme = () => {
//   const context = useContext(ThemeContext);
//   if (!context) {
//     throw new Error("useTheme must be used within ThemeProvider");
//   }
//   return context;
// };

// // Mock API functions
// const api = {
//   expenses: {
//     getAll: () =>
//       Promise.resolve([
//         {
//           id: 1,
//           description: "Grocery Shopping",
//           amount: 85.5,
//           category: "Food",
//           date: "2024-09-15",
//         },
//         {
//           id: 2,
//           description: "Gas Station",
//           amount: 45.0,
//           category: "Transportation",
//           date: "2024-09-14",
//         },
//         {
//           id: 3,
//           description: "Coffee Shop",
//           amount: 12.75,
//           category: "Food",
//           date: "2024-09-13",
//         },
//         {
//           id: 4,
//           description: "Movie Tickets",
//           amount: 32.0,
//           category: "Entertainment",
//           date: "2024-09-12",
//         },
//       ]),
//     create: (expense) => Promise.resolve({ id: Date.now(), ...expense }),
//     update: (id, expense) => Promise.resolve({ id, ...expense }),
//     delete: (id) => Promise.resolve({ success: true }),
//   },
//   categories: {
//     getAll: () =>
//       Promise.resolve([
//         "Food",
//         "Transportation",
//         "Entertainment",
//         "Utilities",
//         "Healthcare",
//         "Shopping",
//       ]),
//   },
//   budgets: {
//     get: (month) => Promise.resolve({ month, amount: 1000 }),
//     set: (month, amount) => Promise.resolve({ month, amount }),
//   },
// };

// // Utility function for CSV export
// const exportToCSV = (data, filename) => {
//   const headers = ["Description", "Amount", "Category", "Date"];
//   const csvContent = [
//     headers.join(","),
//     ...data.map((row) =>
//       [`"${row.description}"`, row.amount, `"${row.category}"`, row.date].join(
//         ","
//       )
//     ),
//   ].join("\n");

//   const blob = new Blob([csvContent], { type: "text/csv" });
//   const url = window.URL.createObjectURL(blob);
//   const a = document.createElement("a");
//   a.href = url;
//   a.download = filename;
//   a.click();
//   window.URL.revokeObjectURL(url);
// };

// src/context/ThemeContext.jsx
import React, { createContext, useContext, useState } from "react";

// Context for theme management
const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <div className={isDark ? "dark" : ""}>{children}</div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};