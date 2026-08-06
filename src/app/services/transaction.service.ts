import { Injectable } from '@angular/core';
import { Transaction } from '../interfaces/transaction';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  transactions: Transaction[] = [];

  // Transação e índice que estão sendo editados
  editingTransaction: Transaction | null = null;
  editingIndex: number | null = null;

  constructor() {}

  addTransaction(transaction: Transaction) {
    this.transactions = [...this.transactions, transaction];
  }

  startEdit(index: number) {
    this.editingIndex = index;
    this.editingTransaction = { ...this.transactions[index] };
  }

  editTransaction(transaction: Transaction, index: number) {
    this.transactions[index] = transaction;

    // Atualiza a referência do array para o Angular atualizar a tela
    this.transactions = [...this.transactions];

    // Sai do modo de edição
    this.editingTransaction = null;
    this.editingIndex = null;
  }

  removeTransaction(index: number) {
    this.transactions = this.transactions.filter((_, i) => i !== index);
  }
}
