import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Game } from '../models/Game';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GamesService {

  // set api url external or url local setups
  //  Examples
  // => API_URI = 'https://gamestore-api.onrender.com/api';
  // => API_URI = 'http://localhost:4751/api';
  API_URI = '';

  constructor(private http: HttpClient) {

  }

  getGames() {
    return this.http.get(`${this.API_URI}/games`)
  }
  getGame(id: string) {
    return this.http.get(`${this.API_URI}/games/${id}`)
  }
  saveGame(game: Game) {
    return this.http.post(`${this.API_URI}/games`, game)
  }

  deleteGame(id: string) {
    return this.http.delete(`${this.API_URI}/games/${id}`)
  }
  updateGame(id: string | number, updateGame: Game): Observable<Game> {
    return this.http.put(`${this.API_URI}/games/${id}`, updateGame)
  }


}
