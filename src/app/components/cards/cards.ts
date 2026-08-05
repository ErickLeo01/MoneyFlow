import { Component } from '@angular/core';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-cards',
  imports: [],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})

export class Cards {

  constructor(public transactionService: TransactionService) {}

  getIncome(): number {
  return this.transactionService.transactions
    .filter(transaction => transaction.type === 'Income')
    .reduce((total, transaction) => total + transaction.value, 0);
}

getExpenses(): number {
  return this.transactionService.transactions
    .filter(transaction => transaction.type === 'Expense')
    .reduce((total, transaction) => total + transaction.value, 0);
}

getTotalTransactions(): number {
  return this.transactionService.transactions.length;
}

}
