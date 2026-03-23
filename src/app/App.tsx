import { RouterProvider } from 'react-router';
import { router } from './routes';
import { ExpenseProvider } from './context/ExpenseContext';

export default function App() {
  return (
    <ExpenseProvider>
      <RouterProvider router={router} />
    </ExpenseProvider>
  );
}
