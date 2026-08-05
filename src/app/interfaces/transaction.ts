export interface Transaction {

  description: string;
  value: number;
  category: string;
  type:  'Income' | 'Expense';
}
