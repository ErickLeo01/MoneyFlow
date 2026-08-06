import { Component, DoCheck } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-transaction-form',
  imports: [FormsModule],
  templateUrl: './transaction-form.html',
  styleUrl: './transaction-form.css',
})
export class TransactionForm implements DoCheck {

  description = '';
  value = '';
  category = '';
  type: 'Income' | 'Expense' = 'Income';

  // Controla para não preencher o formulário várias vezes
  private lastEditingIndex: number | null = null;

  constructor(public transactionService: TransactionService) {}

  ngDoCheck(): void {

    if (
      this.transactionService.editingTransaction &&
      this.transactionService.editingIndex !== this.lastEditingIndex
    ) {

      const transaction = this.transactionService.editingTransaction;

      this.description = transaction.description;
      this.value = transaction.value.toString();
      this.category = transaction.category;
      this.type = transaction.type;

      this.lastEditingIndex = this.transactionService.editingIndex;
    }

  }

  saveTransaction() {

    const transaction = {
      description: this.description,
      value: Number(this.value.replace(',', '.')) || 0,
      category: this.category,
      type: this.type
    };

    if (this.transactionService.editingIndex !== null) {

      this.transactionService.editTransaction(
        transaction,
        this.transactionService.editingIndex
      );

    } else {

      this.transactionService.addTransaction(transaction);

    }

    this.clearForm();
  }

  private clearForm() {

    this.description = '';
    this.value = '';
    this.category = '';
    this.type = 'Income';

    this.lastEditingIndex = null;

  }

}
