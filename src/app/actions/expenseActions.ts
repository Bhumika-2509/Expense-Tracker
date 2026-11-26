
"use server";

import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { getDatabase } from "@/lib/mongodb";
import type { ExpenseFormData } from "@/types/expense";

const COLLECTION_NAME = "expenses";

export async function getExpenses() {
  const db = await getDatabase();

  const expenses = await db
    .collection(COLLECTION_NAME)
    .find({})
    .sort({ createdAt: -1 })
    .toArray();

  return expenses.map((expense) => ({
    _id: expense._id.toString(),
    category: String(expense.category),
    amount: Number(expense.amount),
    description: String(expense.description),
    createdAt: expense.createdAt.toISOString(),
  }));
}

export async function addExpense(data: ExpenseFormData) {
  const category = data.category?.trim();
  const description = data.description?.trim();
  const amount = Number(data.amount);

  const allowedCategories = [
    "Food & Dining",
    "Shopping",
    "Transportation",
    "Entertainment",
    "Health",
    "Education",
    "Bills & Utilities",
    "Other",
  ];

  if (!category || !allowedCategories.includes(category)) {
    throw new Error("Please select a valid category.");
  }

  if (
    !description ||
    description.length > 200 ||
    !Number.isFinite(amount) ||
    amount <= 0
  ) {
    throw new Error("Please enter valid expense details.");
  }

  const db = await getDatabase();

  await db.collection(COLLECTION_NAME).insertOne({
    category,
    amount,
    description,
    createdAt: new Date(),
  });

  revalidatePath("/");
}

export async function deleteExpense(id: string) {
  if (!ObjectId.isValid(id)) {
    throw new Error("Invalid expense ID.");
  }

  const db = await getDatabase();

  const result = await db.collection(COLLECTION_NAME).deleteOne({
    _id: new ObjectId(id),
  });

  if (result.deletedCount === 0) {
    throw new Error("Expense not found.");
  }

  revalidatePath("/");
}
