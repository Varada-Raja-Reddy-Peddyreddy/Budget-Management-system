import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { useExpense } from '../context/ExpenseContext';
import { Badge } from '../components/ui/badge';
import { Receipt } from 'lucide-react';
import { motion } from 'motion/react';

export default function Transactions() {
  const { expenses } = useExpense();

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Food: 'bg-green-100 text-green-800',
      Transport: 'bg-blue-100 text-blue-800',
      Entertainment: 'bg-purple-100 text-purple-800',
      Shopping: 'bg-pink-100 text-pink-800',
      Bills: 'bg-orange-100 text-orange-800',
      Healthcare: 'bg-red-100 text-red-800',
      Other: 'bg-gray-100 text-gray-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  // Sort expenses by date (most recent first)
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Transactions</h1>
              <p className="text-sm text-gray-500 mt-1">View all your expense transactions</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Total Entries</p>
              <p className="text-xl font-semibold text-gray-900">{expenses.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card className="border-gray-200 shadow-sm">
            <CardHeader className="border-b border-gray-100 bg-gray-50/50">
              <CardTitle className="text-lg">All Expenses</CardTitle>
              <CardDescription>A complete list of all your recorded expenses</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              {sortedExpenses.length === 0 ? (
                <div className="text-center py-16">
                  <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    <Receipt className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-1">No transactions yet</h3>
                  <p className="text-sm text-gray-500">Add your first expense to get started!</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sortedExpenses.map((expense, index) => (
                        <motion.tr
                          key={expense.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05, duration: 0.3 }}
                          className="border-b border-gray-200"
                        >
                          <TableCell className="font-medium">{formatDate(expense.date)}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className={getCategoryColor(expense.category)}>
                              {expense.category}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-gray-700">{expense.description}</TableCell>
                          <TableCell className="text-right font-semibold">
                            ${expense.amount.toFixed(2)}
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}