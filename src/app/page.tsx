import ExpenseSummary from "@/components/dashboard/ExpenseSummary";
import ExpenseForm from "@/components/expenses/addExpense/ExpenseForm";
import ExpenseList from "@/components/expenses/expenseList/ExpenseList";

import {
  addExpense,
  deleteExpense,
  getExpenses,
} from "@/app/actions/expenseActions";
import AddExpenseDialog from "@/components/expenses/addExpense/AddExpenseDialog";

export default async function Home() {
  const expenses = await getExpenses();

  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="mb-9 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-xl">
                💰
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-[#17172b] sm:text-3xl">
                Expense Tracker
              </h1>
            </div>

            <p className="mt-2 text-sm text-[#77778c]">
              Manage your money, track your spending, and stay in control.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-green-700">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Personal Finance Dashboard
          </div>
        </header>

        {/* Summary */}
        <div className="mb-8">
          <ExpenseSummary
            totalExpenses={totalExpenses}
            expenseCount={expenses.length}
          />
        </div>

        {/* Main Content */}

        {/* Main Content */}
        <div className="space-y-5">

          {/* Action Bar */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#17172b]">
                Your Transactions
              </h2>
              <p className="mt-1 text-sm text-[#77778c]">
                Manage and track all your expenses.
              </p>
            </div>

            <AddExpenseDialog onAddExpense={addExpense} />
          </div>

          {/* Expense List */}
          <ExpenseList
            expenses={expenses}
            onDelete={deleteExpense}
          />

        </div>


        {/* Footer */}
        <footer className="mt-12 border-t border-[#e9e8f1] py-6 text-center">
          <p className="text-xs text-[#9090a3]">
            Expense Tracker © {new Date().getFullYear()} · Manage your finances smarter.
          </p>
        </footer>

      </div>
    </main>
  );
}
