import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { DollarSign, TrendingUp, Receipt, Calendar } from 'lucide-react';
import { useExpense } from '../context/ExpenseContext';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { motion } from 'motion/react';

export default function Dashboard() {
  const { totalExpenses, expenses } = useExpense();

  const categorySummary = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);

  // Get recent transactions (last 5)
  const recentTransactions = [...expenses]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  // Calculate this month's expenses
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const thisMonthExpenses = expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
  });
  const thisMonthTotal = thisMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Food: 'bg-green-100 text-green-800 border-green-200',
      Transport: 'bg-blue-100 text-blue-800 border-blue-200',
      Entertainment: 'bg-purple-100 text-purple-800 border-purple-200',
      Shopping: 'bg-pink-100 text-pink-800 border-pink-200',
      Bills: 'bg-orange-100 text-orange-800 border-orange-200',
      Healthcare: 'bg-red-100 text-red-800 border-red-200',
      Other: 'bg-gray-100 text-gray-800 border-gray-200',
    };
    return colors[category] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Get top categories by spending
  const topCategories = Object.entries(categorySummary)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const stats = [
    {
      title: 'Total Expenses',
      value: `$${totalExpenses.toFixed(2)}`,
      description: 'All time spending',
      icon: DollarSign,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      title: 'This Month',
      value: `$${thisMonthTotal.toFixed(2)}`,
      description: `${thisMonthExpenses.length} transactions`,
      icon: Calendar,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      title: 'Total Transactions',
      value: expenses.length.toString(),
      description: 'Number of expenses',
      icon: Receipt,
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
    {
      title: 'Average Expense',
      value: `$${expenses.length > 0 ? (totalExpenses / expenses.length).toFixed(2) : '0.00'}`,
      description: 'Per transaction',
      icon: TrendingUp,
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
              <p className="text-sm text-gray-500 mt-1">Welcome back! Here's your spending overview</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Current Date</p>
              <p className="text-sm font-medium text-gray-900">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Card className="border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                        <p className="text-3xl font-semibold text-gray-900 mb-1">{stat.value}</p>
                        <p className="text-xs text-gray-500">{stat.description}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.iconBg}`}>
                        <Icon className={`h-5 w-5 ${stat.iconColor}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Categories */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="border-b border-gray-100 bg-gray-50/50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Top Categories</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">Spending breakdown by category</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {topCategories.length > 0 ? (
                  <div className="space-y-4">
                    {topCategories.map(([category, amount]) => {
                      const percentage = (amount / totalExpenses) * 100;
                      return (
                        <div key={category} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Badge variant="outline" className={getCategoryColor(category)}>
                                {category}
                              </Badge>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-semibold text-gray-900">${amount.toFixed(2)}</p>
                              <p className="text-xs text-gray-500">{percentage.toFixed(1)}%</p>
                            </div>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all"
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="mx-auto w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                      <DollarSign className="h-6 w-6 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-500">No expenses yet</p>
                    <p className="text-xs text-gray-400 mt-1">Start tracking your spending</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Transactions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="border-b border-gray-100 bg-gray-50/50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Recent Transactions</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">Your latest expense entries</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {recentTransactions.length > 0 ? (
                  <div className="space-y-4">
                    {recentTransactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className={`${getCategoryColor(transaction.category)} text-xs`}>
                              {transaction.category}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-900 font-medium">{transaction.description}</p>
                          <p className="text-xs text-gray-500 mt-1">{formatDate(transaction.date)}</p>
                        </div>
                        <div className="text-right ml-4">
                          <p className="text-sm font-semibold text-gray-900">${transaction.amount.toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="mx-auto w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                      <Receipt className="h-6 w-6 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-500">No transactions yet</p>
                    <p className="text-xs text-gray-400 mt-1">Add your first expense</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* All Categories Overview */}
        {Object.keys(categorySummary).length > 0 && (
          <Card className="border-gray-200 shadow-sm">
            <CardHeader className="border-b border-gray-100 bg-gray-50/50">
              <CardTitle className="text-lg">All Categories</CardTitle>
              <p className="text-sm text-gray-500 mt-1">Complete breakdown of expenses by category</p>
            </CardHeader>
            <CardContent className="p-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-right">Percentage</TableHead>
                    <TableHead className="text-right">Transactions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Object.entries(categorySummary)
                    .sort(([, a], [, b]) => b - a)
                    .map(([category, amount]) => {
                      const percentage = (amount / totalExpenses) * 100;
                      const transactionCount = expenses.filter(e => e.category === category).length;
                      return (
                        <TableRow key={category}>
                          <TableCell>
                            <Badge variant="outline" className={getCategoryColor(category)}>
                              {category}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right font-semibold">${amount.toFixed(2)}</TableCell>
                          <TableCell className="text-right text-gray-600">{percentage.toFixed(1)}%</TableCell>
                          <TableCell className="text-right text-gray-600">{transactionCount}</TableCell>
                        </TableRow>
                      );
                    })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}