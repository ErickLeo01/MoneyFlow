import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-transaction-form',
  imports: [FormsModule],
  templateUrl: './transaction-form.html',
  styleUrl: './transaction-form.css',
})
export class TransactionForm {

  description = '';
  value = '';
  category = '';
  type: 'Income' | 'Expense' = 'Income';

  constructor(public transactionService: TransactionService) {}

  saveTransaction() {
    const transaction = {
      description: this.description,
      value: Number(this.value.replace(',', '.')) || 0,
      category: this.category,
      type: this.type
    };

    this.transactionService.addTransaction(transaction);

    this.description = '';
    this.value = '';
    this.category = '';
    this.type = 'Income';
  }
}
