// src/utils/index.js
import exportCSV from "./exportCSV";

const api = {
  expenses: {
    getAll: () =>
      Promise.resolve([
        {
          id: 1,
          description: "Grocery Shopping",
          amount: 85.5,
          category: "Food",
          date: "2024-09-15",
        },
        {
          id: 2,
          description: "Gas Station",
          amount: 45.0,
          category: "Transportation",
          date: "2024-09-14",
        },
        {
          id: 3,
          description: "Coffee Shop",
          amount: 12.75,
          category: "Food",
          date: "2024-09-13",
        },
        {
          id: 4,
          description: "Movie Tickets",
          amount: 32.0,
          category: "Entertainment",
          date: "2024-09-12",
        },
      ]),
    create: (expense) => Promise.resolve({ id: Date.now(), ...expense }),
    update: (id, expense) => Promise.resolve({ id, ...expense }),
    delete: (id) => Promise.resolve({ success: true }),
  },
  categories: {
    getAll: () =>
      Promise.resolve([
        "Food",
        "Transportation",
        "Entertainment",
        "Utilities",
        "Healthcare",
        "Shopping",
      ]),
  },
  budgets: {
    get: (month) => Promise.resolve({ month, amount: 1000 }),
    set: (month, amount) => Promise.resolve({ month, amount }),
  },
};

// Export both api and exportCSV as named exports
export { api, exportCSV };