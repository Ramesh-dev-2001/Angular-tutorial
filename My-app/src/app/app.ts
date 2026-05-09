import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  title = "welcome";
  handleEvent(){
    console.log('clicked');
  }

  onTyping(event : any){
    console.log("typed:"+ event.target.value)
  }

  onKeyUp(event: any){
    console.log("keys im entering:" + event.key)
  }

  mouseHover(event: any){
    console.log("hovered" + event.mouseover);
  }
}
