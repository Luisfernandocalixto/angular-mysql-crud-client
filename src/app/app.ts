import { Component, signal } from '@angular/core';
import {  RouterOutlet } from '@angular/router';
import { Navigation } from '../app/components/navigation/navigation';
import { GamesService } from './services/games.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navigation, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [GamesService]
})
export class App {
  protected readonly title = signal('client');
}
