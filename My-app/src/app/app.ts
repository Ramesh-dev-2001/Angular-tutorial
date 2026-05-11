import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SmilePipe } from './smile-pipe';

@Component({
  selector: 'app-root',
  imports: [SmilePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name: string = "Ramesh";
}
