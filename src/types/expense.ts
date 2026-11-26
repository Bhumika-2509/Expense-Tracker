
export interface Expense {
  _id: string;
  category: string;
  amount: number;
  description: string;
  createdAt: Date | string;
}

export interface ExpenseFormData {
  category: string;
  amount: number;
  description: string;
}
