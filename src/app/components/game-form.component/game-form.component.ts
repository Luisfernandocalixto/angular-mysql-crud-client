import { Component, HostBinding, OnInit } from '@angular/core';
import { Game } from '../../models/Game';

import { GamesService } from '../../services/games.service';
import { ActivatedRoute, Router } from '@angular/router';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  standalone: true,
  selector: 'app-game-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './game-form.component.html',
  styleUrl: './game-form.component.css',
})
export class GameFormComponent implements OnInit {

  @HostBinding('class') classes = 'row'

  game: Game = {
    id: 0,
    title: '',
    description: '',
    image: '',
    created_at: new Date(),
  }

  edit: boolean = false;

  constructor(private gameService: GamesService, private router: Router, private activatedRoute: ActivatedRoute) {

  }


  ngOnInit(): void {
    const params = this.activatedRoute.snapshot.params;
    if (params['id']) {
      this.gameService.getGame(params['id'])
        .subscribe(
          res => {
            this.game = res;
            this.edit = true;
          },
          err => console.error(err)

        )
    }

  }


  saveNewGame() {
    // event.preventDefault();
    delete this.game.created_at;
    delete this.game.id;

    this.gameService.saveGame(this.game)
      .subscribe(
        res => {
          // this.router.navigate(['/games']);
          console.log('antes de navegar');
          this.router.navigate(['/games'])
            .then(result => console.log('navigate:', result));

        },
        err => {
          console.error(err, 'err');

        }
      )

  }

  updateGame() {

    if (this.game.id) {
      delete this.game.created_at;

      this.gameService.updateGame(this.game.id, this.game).
        subscribe(
          res => {
            this.router.navigate(['/games']);
          },
          err => {
            console.error(err, 'err');

          }
        )

    } else {
      console.error('no provided id');

    }


  }

}
