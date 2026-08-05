import { Injectable } from '@angular/core';
import { Transaction } from '../interfaces/transaction';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  transactions: Transaction[] = [];

  // Observable que avisa quando uma transação entra em modo de edição
  private editingTransactionSubject =
    new BehaviorSubject<Transaction | null>(null);

  // Observable público
  editingTransaction$ =
    this.editingTransactionSubject.asObservable();

  // Índice da transação em edição
  editingIndex: number | null = null;

  constructor() {}

  getTransaction(index: number) {
    return this.transactions[index];
  }

  addTransaction(transaction: Transaction) {
    this.transactions = [...this.transactions, transaction];
    console.log(this.transactions);
  }

  startEdit(index: number) {
    this.editingIndex = index;

    // Envia uma cópia da transação para quem estiver inscrito
    this.editingTransactionSubject.next({
      ...this.transactions[index]
    });

    console.log('Editando:', this.transactions[index]);
  }

  editTransaction(transaction: Transaction, index: number) {
    this.transactions[index] = transaction;

    // Cria uma nova referência para atualizar a tela
    this.transactions = [...this.transactions];

    // Finaliza o modo de edição
    this.editingIndex = null;
    this.editingTransactionSubject.next(null);
  }

  removeTransaction(index: number) {
    this.transactions = this.transactions.filter((_, i) => i !== index);
  }
}
