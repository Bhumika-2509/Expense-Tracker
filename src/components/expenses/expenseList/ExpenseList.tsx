
import type { Expense } from "@/types/expense";
import ExpenseItem from "./ExpenseItem";

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => Promise<void>;
}

export default function ExpenseList({
  expenses,
  onDelete,
}: ExpenseListProps) {
  return (
    <section className="max-h-[400px] overflow-y-auto rounded-2xl border border-[#e9e8f1] bg-white p-6 shadow-sm sm:p-7">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#17172b]">
            Recent Expenses
          </h2>

          <p className="mt-1 text-sm text-[#77778c]">
            Your latest spending activity
          </p>
        </div>

        <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600">
          {expenses.length} Records
        </span>
      </div>

      {expenses.length > 0 ? (
        <div className="space-y-3">
          {expenses.map((expense) => (
            <ExpenseItem
              key={expense._id}
              expense={expense}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#dedde9] px-5 py-12 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-3xl">
            💸
          </div>

          <h3 className="font-semibold text-[#343449]">
            No expenses yet
          </h3>

          <p className="mt-2 max-w-xs text-sm text-[#9090a3]">
            Your expenses will appear here once you add your first transaction.
          </p>
        </div>
      )}
    </section>
  );
}
