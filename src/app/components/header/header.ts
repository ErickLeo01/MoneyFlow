import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  name: string = "Erick";
  currentBalance: number = 99999.99

  constructor() { }

  checkIfTheBalanceIsPositiveOrNegative() {
  if(this.currentBalance > 0 ) {
    return this.name + ", seu saldo está positivo! Continue assim!";
  } else if (this.currentBalance == 0) {
    return this.name + ", seu saldo está zerado! ";
  } else {
    return this.name + ", seu saldo está negativado!"
  }
}

}
