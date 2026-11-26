
"use client";

import { useState, FormEvent } from "react";
import type { ExpenseFormData } from "@/types/expense";

interface ExpenseFormProps {
  onAddExpense: (data: ExpenseFormData) => Promise<void>;
}

const categories = [
  "Food & Dining",
  "Shopping",
  "Transportation",
  "Entertainment",
  "Health",
  "Education",
  "Bills & Utilities",
  "Other",
];

export default function ExpenseForm({
  onAddExpense,
}: ExpenseFormProps) {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const numericAmount = Number(amount);

    if (!category || !description.trim() || !amount.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    try {
      setIsSubmitting(true);

      await onAddExpense({
        category,
        amount: numericAmount,
        description: description.trim(),
      });

      setCategory("");
      setAmount("");
      setDescription("");
    } catch {
      setError("Unable to add expense. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-white p-3  sm:p-7">
      <div className="mb-7">

        <h2 className="text-xl font-bold text-[#17172b]">
          Add New Expense
        </h2>

        <p className="mt-1 text-sm text-[#77778c]">
          Record your spending and keep track of your money.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="category"
            className="mb-2 block text-sm font-semibold text-[#343449]"
          >
            Category
          </label>

          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="w-full rounded-xl border border-[#e9e8f1] bg-white px-4 py-3 text-sm text-[#343449] outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          >
            <option value="">Select a category</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="amount"
            className="mb-2 block text-sm font-semibold text-[#343449]"
          >
            Amount (₹)
          </label>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#77778c]">
              ₹
            </span>

            <input
              id="amount"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              className="w-full rounded-xl border border-[#e9e8f1] py-3 pl-9 pr-4 text-sm text-[#343449] outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="description"
            className="mb-2 block text-sm font-semibold text-[#343449]"
          >
            Description
          </label>

          <textarea
            id="description"
            rows={3}
            maxLength={200}
            placeholder="What was this expense for?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="w-full resize-none rounded-xl border border-[#e9e8f1] px-4 py-3 text-sm text-[#343449] outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#6558d3] px-2 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-[#5145bd] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            "Adding Expense..."
          ) : (
            <>
              <span className="text-lg">+</span>
              Add Expense
            </>
          )}
        </button>
      </form>
    </section>
  );
}
