import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Game } from '../models/game';
@Injectable({
  providedIn: 'root'
})
export class GameCallService {

  private apiUrl = 'https://691608f6465a9144626ea962.mockapi.io/api/webDesign/videogames';
  constructor(private http: HttpClient) { }

  getGames(): Observable<Game[]> {
    return this.http.get<Game[]>(this.apiUrl);
  }
  addGame(game: Game): Observable<Game> {
    return this.http.post<Game>(this.apiUrl, game);
  }
  putGame(game: Game): Observable<Game> {
    const url = `${this.apiUrl}/${game.id}`;
    return this.http.put<Game>(url, game);
  }
  deleteGame(gameId: number): Observable<void> {
    const url = `${this.apiUrl}/${gameId}`;
    return this.http.delete<void>(url);
  }
  

}
