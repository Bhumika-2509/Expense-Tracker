
"use client";

import { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import type { ExpenseFormData } from "@/types/expense";

interface AddExpenseDialogProps {
  onAddExpense: (data: ExpenseFormData) => Promise<void>;
}

export default function AddExpenseDialog({
  onAddExpense,
}: AddExpenseDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleAddExpense = async (data: ExpenseFormData) => {
    await onAddExpense(data);
    setIsOpen(false);
  };

  return (
    <>
      {/* Open Modal Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-xl bg-[#6558d3] px-3 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-[#5145bd]"
      >
        <span className="text-lg">+</span>
        Add Expense
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative max-h-[100vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-3 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-xl text-gray-500 transition hover:bg-gray-200 hover:text-gray-800"
              aria-label="Close"
            >
              ×
            </button>

            <ExpenseForm onAddExpense={handleAddExpense} />
          </div>
        </div>
      )}
    </>
  );
}
