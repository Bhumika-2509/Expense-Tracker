
interface ExpenseSummaryProps {
  totalExpenses: number;
  expenseCount: number;
}

export default function ExpenseSummary({
  totalExpenses,
  expenseCount,
}: ExpenseSummaryProps) {
  const formattedAmount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "INR",
  }).format(totalExpenses);

  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#6558d3] to-[#8275eb] p-7 text-white shadow-lg shadow-indigo-200/50">
      <div className="relative z-10 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-100">
              Total Expenses
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight">
              {formattedAmount}
            </h2>
          </div>

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl">
            ₹
          </div>
        </div>

        <div className="h-px bg-white/20" />

        <div className="flex items-center justify-between">
          <p className="text-sm text-indigo-100">
            Your total recorded spending
          </p>

          <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">
            {expenseCount} {expenseCount === 1 ? "Expense" : "Expenses"}
          </span>
        </div>
      </div>

      {/* Decorative circles */}
      <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10" />
      <div className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-white/10" />
    </section>
  );
}
