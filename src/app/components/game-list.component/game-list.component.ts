import { Component, HostBinding, OnInit } from '@angular/core';

import { GamesService } from '../../services/games.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-game-list.component',
  imports: [CommonModule, RouterLink],
  templateUrl: './game-list.component.html',
  styleUrl: './game-list.component.css',
})
export class GameListComponent implements OnInit {

  @HostBinding('class') classes = 'row';

  games: any = [];

  constructor(private gamesService: GamesService) {

  }
  ngOnInit(): void {
    console.log('GameList cargado');
    
    this.getGames();
  }
  
  getGames() {
    this.gamesService.getGames().subscribe(
      res => {
        this.games = res;
      },
      err => console.error(err)

    )
  }

  deleteGame(id: string) {
    this.gamesService.deleteGame(id).subscribe(
      res => {
        console.log(res);
        this.getGames();

      },
      err => {
        console.error(err);

      },
    )
  }



  editGame(id: string) {
    console.log(id);

  }
}
