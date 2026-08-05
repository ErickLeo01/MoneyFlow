import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Cards } from "./components/cards/cards";
import { TransactionService } from './services/transaction.service';
import { TransactionForm } from './components/transaction-form/transaction-form';
import { TransactionList } from "./components/transaction-list/transaction-list";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Cards, TransactionForm, TransactionList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('moneyflow');
}
