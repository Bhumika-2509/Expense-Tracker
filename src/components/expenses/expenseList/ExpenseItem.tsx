
"use client";

import { useState } from "react";
import type { Expense } from "@/types/expense";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Utensils, ShoppingCart, Car, Clapperboard, Pill, Lightbulb, NotebookText, Pin } from "lucide-react";

interface ExpenseItemProps {
  expense: Expense;
  onDelete: (id: string) => Promise<void>;
}

const categoryStyles: Record<string, string> = {
  "Food & Dining": "bg-orange-50 text-orange-600",
  Shopping: "bg-pink-50 text-pink-600",
  Transportation: "bg-blue-50 text-blue-600",
  Entertainment: "bg-purple-50 text-purple-600",
  Health: "bg-green-50 text-green-600",
  Education: "bg-yellow-50 text-yellow-700",
  "Bills & Utilities": "bg-cyan-50 text-cyan-700",
  Other: "bg-gray-100 text-gray-600",
};

const categoryIcons: Record<
  string,
  { icon: React.ElementType; bg: string; color: string }
> = {
  "Food & Dining": {
    icon: Utensils,
    bg: "bg-orange-100",
    color: "text-orange-600",
  },
  Shopping: {
    icon: ShoppingCart,
    bg: "bg-pink-100",
    color: "text-pink-600",
  },
  Transportation: {
    icon: Car,
    bg: "bg-blue-100",
    color: "text-blue-600",
  },
  Entertainment: {
    icon: Clapperboard,
    bg: "bg-purple-100",
    color: "text-purple-600",
  },
  Health: {
    icon: Pill,
    bg: "bg-red-100",
    color: "text-red-600",
  },
  Education: {
    icon: NotebookText,
    bg: "bg-indigo-100",
    color: "text-indigo-600",
  },
  "Bills & Utilities": {
    icon: Lightbulb,
    bg: "bg-yellow-100",
    color: "text-yellow-600",
  },
  Other: {
    icon: Pin,
    bg: "bg-gray-100",
    color: "text-gray-600",
  },
};

export default function ExpenseItem({
  expense,
  onDelete,
}: ExpenseItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setIsDeleting(true);
      await onDelete(expense._id);
    } catch {
      setError("Unable to delete expense.");
      setIsDeleting(false);
    }
  };
  const category = categoryIcons[expense.category] || categoryIcons.Other;
  const Icon = category.icon;

  return (
    <div className="group rounded-xl border border-[#eeeef4] bg-white p-4 transition hover:border-indigo-100 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${category.bg} ${category.color}`}
          >
            <Icon size={21} strokeWidth={1.8} />
          </div>


          <div className="min-w-0">
            <h3 className="break-words text-sm font-semibold text-[#25253b] sm:line-clamp-1">
              {expense.description}
            </h3>

            <p className="mt-1 text-xs text-[#9090a3]">
              {formatDate(expense.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <div className="text-right">
            <p className="font-bold text-[#25253b]">
              {formatCurrency(expense.amount)}
            </p>

            <span
              className={`mt-1 inline-block rounded-full px-2 py-1 text-[10px] font-semibold ${categoryStyles[expense.category] ||
                categoryStyles.Other
                }`}
            >
              {expense.category}
            </span>
          </div>

          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            aria-label={`Delete ${expense.description}`}
            title="Delete expense"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-500 disabled:opacity-50"
          >
            {isDeleting ? (
              <span className="text-xs">...</span>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18" />
                <path d="M8 6V4h8v2" />
                <path d="m19 6-1 14H6L5 6" />
                <path d="M10 11v5M14 11v5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
