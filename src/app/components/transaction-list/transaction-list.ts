import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-transaction-list',
  imports: [CommonModule],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css',
})

export class TransactionList {

  constructor(public transactionService: TransactionService) {}

  editTransaction(index: number) {
  this.transactionService.startEdit(index);
}

  deleteTransaction(index: number) {
    this.transactionService.removeTransaction(index);
  }

  translateCategory(category: string): string {
    switch (category) {
      case 'food':
        return 'Alimentação';
      case 'market':
        return 'Mercado';
      case 'personal':
        return 'Pessoal';
      case 'remedy':
        return 'Remédio';
      case 'entertainment':
        return 'Entretenimento';
      case 'transport':
        return 'Transporte';
      case 'housing':
        return 'Moradia';
      case 'bills':
        return 'Contas';
      case 'education':
        return 'Educação';
      default:
        return 'Outros';
    }
  }

  translateType(type: 'Income' | 'Expense'): string {
    return type === 'Income' ? 'Receita' : 'Despesa';
  }

}
