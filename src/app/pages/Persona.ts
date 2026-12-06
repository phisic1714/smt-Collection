import { Component, signal } from '@angular/core';
import gamesList from '../util/gameslist.json';
import { FrutigerButton } from '../components/FrutigerButton';

@Component({
  imports: [FrutigerButton],
  selector: 'persona',
  template: `
    <div class="content">
      @for (item of games(); track item.run) {
        <button
          class="game-button"
          type="button"
          (click)="onPress(item)"
          [attr.aria-label]="'Launch ' + item.name"
        >
          <img class="game-box" [src]="item.image" [alt]="item.name" />
        </button>
      }
      <frutibtn>ดดด</frutibtn>
    </div>
  `,
  styleUrls: ['../app.css'],
})
export class Persona {
  readonly games = signal(gamesList);
  onPress(game: (typeof gamesList)[number]) {
    window.open(
      game.platform === 'Steam'
        ? `steam://rungameid/${game.run}`
        : `smtlauncher://launch?id=${game.run}`,
    );
  }
}
