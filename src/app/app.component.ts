import { Component, ElementRef, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GameComponentComponent } from '../components/game-component/game-component.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GameComponentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  @ViewChild('footer') footer!: ElementRef;

  scrollToBottom() {
    if (this.footer) {
      this.footer.nativeElement.scrollIntoView({ behavior: 'smooth' });
    }
  }
  title = 'Segundo Parcial';
}
