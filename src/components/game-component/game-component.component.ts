import {
  Component,
  OnInit,
  ElementRef,
  Renderer2,
  ViewChild,
} from '@angular/core';
import { Game } from '../../models/game';
import { GameCallService } from '../../services/game-service.service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-game-component',
  imports: [FormsModule],
  templateUrl: './game-component.component.html',
  styleUrl: './game-component.component.css',
})
export class GameComponentComponent implements OnInit {
  actualGame: Game = { id: 0, title: '', genre: '', releaseDate: new Date(), imageUrl: '', rating: 0 };
  games: Game[] = [];
  newGame: Game = { id: 0, title: '', genre: '', releaseDate: null, imageUrl: '', rating: 0 };
  currentIndex: number = -1;
  ngOnInit(): void {
    this.getGames();
  }
  getGames(): void {
  this.gameCallService.getGames().subscribe({
    next: (data: Game[]) => {
      this.games = data;

    },
    error: (err) => {
      alert('Error al obtener los juegos: ' + err);
      this.games  = [];
    }
  });
}

  @ViewChild('modalEdit') editModal!: ElementRef;
  constructor(
    private gameCallService: GameCallService,
    private renderer: Renderer2
  ) {}

  showEditModal(game: Game): void {
    this.actualGame = { ...game };
    this.currentIndex = this.games.indexOf(game);
    this.renderer.setStyle(this.editModal.nativeElement, 'display', 'flex');
  }

  cancelUpdate() {
    this.renderer.setStyle(this.editModal.nativeElement, 'display', 'none');
  }

  updateGame(): void {
  if (
    !this.actualGame.title ||
    !this.actualGame.genre ||
    !this.actualGame.releaseDate ||
    !this.actualGame.imageUrl ||
    !this.actualGame.rating
  ) {
    alert('Por favor, complete todos los campos antes de actualizar.');
    return;
  }

    this.gameCallService.putGame(this.actualGame).subscribe({
      next: (updatedGame) => {
        this.games[this.currentIndex] = updatedGame;
        this.renderer.setStyle(this.editModal.nativeElement, 'display', 'none');
      },
      error: (err) => {
        console.error('Error al actualizar el post:', err);
        alert('No se pudo actualizar el post. Inténtelo más tarde.');
      }
    });
}


  removeGame(postId: number): void {
  this.gameCallService.deleteGame(postId).subscribe({
    next: () => {
      this.games = this.games.filter((game) => game.id !== postId);
      
    },
    error: (err) => {
      console.error('Error al eliminar el juego:', err);
      alert('No se pudo eliminar el juego.');
    }
  });
}
  @ViewChild('releaseDateInput') releaseDateInput! :ElementRef;
  saveGame() {

    console.log(this.releaseDateInput);
    
    if (!this.newGame.title || !this.newGame.genre || !this.newGame.releaseDate || !this.newGame.imageUrl || !this.newGame.rating) {
      alert('Por favor, complete todos los campos antes de guardar.');
      return;
    }
    if (this.newGame.releaseDate instanceof Date && isNaN(this.newGame.releaseDate.getTime())) {
        alert('Por favor, ingrese una fecha de lanzamiento válida.');
        return;
    }
    this.gameCallService.addGame(this.newGame).subscribe({
    next: (createdGame) => {
      this.games.push(createdGame);
      this.newGame = { id: 0, title: '', genre: '', releaseDate: new Date(), imageUrl: '', rating: 0 };
    },
    error: (err) => {
      console.error('Error al guardar el post:', err);
      alert('No se pudo guardar el post. Inténtelo más tarde.');
    }
  });
  }
}
