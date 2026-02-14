import React, { useState, useEffect } from 'react';
import { Plus, DollarSign, TrendingUp, TrendingDown, Calendar, Tag, Trash2, CreditCard as Edit3 } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../contexts/AuthContext';
import { database } from '../../lib/database';

interface Expense {
  id: string;
  event_id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  is_paid: boolean;
}

interface BudgetCategory {
  category: string;
  allocated: number;
  spent: number;
  remaining: number;
}

export const BudgetTracker: React.FC = () => {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [budgetCategories, setBudgetCategories] = useState<BudgetCategory[]>([]);
  const [formData, setFormData] = useState({
    event_id: '',
    category: '',
    description: '',
    amount: 0,
    date: new Date().toISOString().split('T')[0],
    is_paid: false
  });

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      // Fetch events and expenses from database
      const eventsData = await database.events.getAll();
      const expensesData = await database.expenses.getAll();

      setEvents(eventsData);
      setExpenses(expensesData);

      // Calculate budget categories
      const categories = calculateBudgetCategories(eventsData, expensesData);
      setBudgetCategories(categories);
    } catch (error) {
      console.error('Error fetching data:', error);
      // Fallback to empty arrays
      setEvents([]);
      setExpenses([]);
    }
  };

  const calculateBudgetCategories = (events: any[], expenses: Expense[]) => {
    const categoryMap = new Map();
    
    // Initialize categories
    const defaultCategories = ['Venue', 'Catering', 'Decoration', 'Entertainment', 'Photography', 'Transportation'];
    defaultCategories.forEach(cat => {
      categoryMap.set(cat, { category: cat, allocated: 0, spent: 0, remaining: 0 });
    });

    // Calculate allocated budget (distribute evenly for demo)
    const totalBudget = events.reduce((sum, event) => sum + event.budget, 0);
    const budgetPerCategory = totalBudget / defaultCategories.length;
    
    defaultCategories.forEach(cat => {
      const category = categoryMap.get(cat);
      category.allocated = budgetPerCategory;
    });

    // Calculate spent amounts
    expenses.forEach(expense => {
      if (categoryMap.has(expense.category)) {
        const category = categoryMap.get(expense.category);
        category.spent += expense.amount;
      }
    });

    // Calculate remaining
    categoryMap.forEach(category => {
      category.remaining = category.allocated - category.spent;
    });

    return Array.from(categoryMap.values());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;

    try {
      const newExpense = await database.expenses.create({
        ...formData,
        user_id: user.id,
      });

      const updatedExpenses = [...expenses, newExpense as Expense];
      setExpenses(updatedExpenses);

      // Trigger custom event for real-time updates
      window.dispatchEvent(new CustomEvent('dataUpdated'));

      // Recalculate budget categories
      const categories = calculateBudgetCategories(events, updatedExpenses);
      setBudgetCategories(categories);

      setShowAddExpense(false);
      setFormData({
        event_id: '',
        category: '',
        description: '',
        amount: 0,
        date: new Date().toISOString().split('T')[0],
        is_paid: false
      });
    } catch (error) {
      console.error('Error adding expense:', error);
      alert('Failed to add expense. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
               name === 'amount' ? Number(value) : value
    }));
  };

  const deleteExpense = async (expenseId: string) => {
    if (!confirm('Are you sure you want to delete this expense?')) return;
    
    try {
      await database.expenses.delete(expenseId);
      const updatedExpenses = expenses.filter(exp => exp.id !== expenseId);
      setExpenses(updatedExpenses);
      
      const categories = calculateBudgetCategories(events, updatedExpenses);
      setBudgetCategories(categories);
    } catch (error) {
      console.error('Error deleting expense:', error);
      alert('Failed to delete expense. Please try again.');
    }
  };

  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const totalBudget = events.reduce((sum, event) => sum + event.budget, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Budget Tracker</h1>
          <p className="text-gray-600">Monitor your event expenses and budget allocation</p>
        </div>
        <Button onClick={() => setShowAddExpense(true)} className="flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          Add Expense
        </Button>
      </div>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card variant="elevated" className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Budget</p>
                <p className="text-2xl font-bold">₹{totalBudget.toLocaleString('en-IN')}</p>
              </div>
              <DollarSign className="w-8 h-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card variant="elevated" className="bg-gradient-to-r from-red-500 to-red-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm">Total Spent</p>
                <p className="text-2xl font-bold">₹{totalSpent.toLocaleString('en-IN')}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-red-200" />
            </div>
          </CardContent>
        </Card>

        <Card variant="elevated" className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Remaining</p>
                <p className="text-2xl font-bold">₹{(totalBudget - totalSpent).toLocaleString('en-IN')}</p>
              </div>
              <TrendingDown className="w-8 h-8 text-green-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Expense Form */}
      {showAddExpense && (
        <Card variant="elevated">
          <CardHeader>
            <h2 className="text-xl font-semibold">Add New Expense</h2>
            <button
              onClick={() => setShowAddExpense(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event</label>
                <select
                  name="event_id"
                  value={formData.event_id}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select Event</option>
                  {events.map(event => (
                    <option key={event.id} value={event.id}>{event.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select Category</option>
                  <option value="Venue">Venue</option>
                  <option value="Catering">Catering</option>
                  <option value="Decoration">Decoration</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Photography">Photography</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <Input
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                placeholder="Expense description..."
              />

              <Input
                label="Amount (₹)"
                name="amount"
                type="number"
                value={formData.amount}
                onChange={handleChange}
                required
                min="0"
              />

              <Input
                label="Date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                required
              />

              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="is_paid"
                  checked={formData.is_paid}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label className="text-sm text-gray-700">Mark as paid</label>
              </div>

              <div className="md:col-span-2 flex space-x-4">
                <Button type="submit">Add Expense</Button>
                <Button type="button" variant="outline" onClick={() => setShowAddExpense(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Budget Categories */}
      <Card variant="elevated">
        <CardHeader>
          <h2 className="text-xl font-semibold">Budget Categories</h2>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {budgetCategories.map(category => (
              <div key={category.category} className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium text-gray-900 mb-2">{category.category}</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Allocated:</span>
                    <span className="font-medium">₹{category.allocated.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Spent:</span>
                    <span className="font-medium text-red-600">₹{category.spent.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Remaining:</span>
                    <span className={`font-medium ${category.remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      ₹{category.remaining.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${category.spent > category.allocated ? 'bg-red-500' : 'bg-green-500'}`}
                      style={{ width: `${Math.min((category.spent / category.allocated) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Expenses */}
      <Card variant="elevated">
        <CardHeader>
          <h2 className="text-xl font-semibold">Recent Expenses</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {expenses.map(expense => {
              const event = events.find(e => e.id === expense.event_id);
              return (
                <div key={expense.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      expense.is_paid ? 'bg-green-100' : 'bg-yellow-100'
                    }`}>
                      <Tag className={`w-5 h-5 ${expense.is_paid ? 'text-green-600' : 'text-yellow-600'}`} />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{expense.description}</h3>
                      <p className="text-sm text-gray-600">
                        {expense.category} • {event?.title || 'Unknown Event'} • {expense.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="font-medium text-gray-900">₹{expense.amount.toLocaleString('en-IN')}</p>
                      <p className={`text-xs ${expense.is_paid ? 'text-green-600' : 'text-yellow-600'}`}>
                        {expense.is_paid ? 'Paid' : 'Pending'}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-gray-400 hover:text-blue-600 transition-colors">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteExpense(expense.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};