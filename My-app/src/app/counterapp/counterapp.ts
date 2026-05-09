import { Component, signal } from '@angular/core';
import { single } from 'rxjs';

@Component({
  selector: 'app-counterapp',
  imports: [],
  templateUrl: './counterapp.html',
  styleUrl: './counterapp.css',
})
export class Counterapp {

  counter: number = 0;

  increment(){
    this.counter++;
  }

  decrement(){
    this.counter--;
  }

  reset(){
    this.counter = 0;
  }

}
