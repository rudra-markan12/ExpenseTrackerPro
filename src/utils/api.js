// utils/api.js
import axios from 'axios';

// Base configuration
const BASE_URL = 'http://localhost:8080'; // Change port if different

// Create axios instance
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`, config.data);
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status}`, response.data);
    return response;
  },
  (error) => {
    console.error('Response Error:', error.response?.data || error.message);
    
    // Handle common errors
    if (error.response?.status === 404) {
      console.error('Resource not found');
    } else if (error.response?.status === 500) {
      console.error('Server error');
    } else if (error.code === 'ECONNABORTED') {
      console.error('Request timeout');
    }
    
    return Promise.reject(error);
  }
);

// Data transformation functions
const transformExpenseForBackend = (expense) => {
  return {
    category: expense.category,
    description: expense.description,
    ammount: parseFloat(expense.amount), // Note: backend has 'ammount' spelling
    date: expense.date,
    // user: null, // Add user if needed
  };
};

const transformExpenseFromBackend = (expense) => {
  return {
    id: expense.userId, // Backend uses userId as primary key
    category: expense.category,
    description: expense.description,
    amount: expense.ammount, // Transform back to 'amount'
    date: expense.date,
    createdAt: expense.createdAt || new Date().toISOString(),
  };
};

// API functions
export const api = {
  expenses: {
    // Get all expenses
    getAll: async () => {
      try {
        const response = await apiClient.get('/expense');
        const expenses = response.data;
        return Array.isArray(expenses) 
          ? expenses.map(transformExpenseFromBackend)
          : [];
      } catch (error) {
        console.error('Error fetching expenses:', error);
        throw new Error('Failed to fetch expenses');
      }
    },

    // Create new expense
    create: async (expenseData) => {
      try {
        const transformedData = transformExpenseForBackend(expenseData);
        const response = await apiClient.post('/expense', transformedData);
        return transformExpenseFromBackend(response.data);
      } catch (error) {
        console.error('Error creating expense:', error);
        throw new Error('Failed to create expense');
      }
    },

    // Update expense
    update: async (id, expenseData) => {
      try {
        // For update, create DTO object (based on your ExpenseENtityDto)
        const updateData = {
          category: expenseData.category,
          description: expenseData.description,
          ammount: parseFloat(expenseData.amount),
          date: expenseData.date,
        };
        
        const response = await apiClient.put(`/expense/${id}`, updateData);
        return transformExpenseFromBackend(response.data);
      } catch (error) {
        console.error('Error updating expense:', error);
        throw new Error('Failed to update expense');
      }
    },

    // Delete expense
    delete: async (id) => {
      try {
        const response = await apiClient.delete(`/expense/${id}`);
        return response.data;
      } catch (error) {
        console.error('Error deleting expense:', error);
        throw new Error('Failed to delete expense');
      }
    },

    // Get expenses by date
    getByDate: async (date) => {
      try {
        const response = await apiClient.get(`/expense/${date}`);
        const expenses = response.data;
        return Array.isArray(expenses) 
          ? expenses.map(transformExpenseFromBackend)
          : [];
      } catch (error) {
        console.error('Error fetching expenses by date:', error);
        throw new Error('Failed to fetch expenses by date');
      }
    },
  },

  // Categories API (mock for now - add real endpoint if needed)
  categories: {
    getAll: async () => {
      try {
        // Mock categories - replace with real API if you have categories endpoint
        return [
          'Food',
          'Transportation', 
          'Entertainment',
          'Healthcare',
          'Shopping',
          'Utilities',
          'Education',
          'Travel',
          'Other'
        ];
      } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
      }
    },
  },

  // Budget API (mock for now - add real endpoint if needed)
  budgets: {
    get: async (month) => {
      try {
        // Mock budget - replace with real API if you have budget endpoint
        return {
          month,
          amount: 1000,
          spent: 0,
          remaining: 1000,
        };
      } catch (error) {
        console.error('Error fetching budget:', error);
        return null;
      }
    },

    set: async (month, amount) => {
      try {
        // Mock budget setting - replace with real API
        return {
          month,
          amount,
          spent: 0,
          remaining: amount,
        };
      } catch (error) {
        console.error('Error setting budget:', error);
        throw new Error('Failed to set budget');
      }
    },
  },
};

// Export CSV function (keep existing)
export const exportCSV = (data, filename) => {
  try {
    const headers = ['Description', 'Amount', 'Category', 'Date'];
    const csvContent = [
      headers.join(','),
      ...data.map(row => [
        `"${row.description}"`,
        row.amount,
        `"${row.category}"`,
        row.date
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error exporting CSV:', error);
    alert('Failed to export CSV');
  }
};

// Health check function
export const checkServerHealth = async () => {
  try {
    const response = await apiClient.get('/expense');
    return true;
  } catch (error) {
    console.error('Server health check failed:', error);
    return false;
  }
};

export default api;