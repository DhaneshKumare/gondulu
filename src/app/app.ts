import { Component, signal } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  // Change this secret as needed. Keep it secret.
  private readonly SECRET = 'letmein';

  protected readonly input = signal('');
  protected readonly loggedIn = signal(false);
  protected readonly error = signal('');

  constructor() {
    // restore session if previously unlocked
    try {
      if (typeof localStorage !== 'undefined' && localStorage.getItem('pondulu_unlocked') === '1') {
        this.loggedIn.set(true);
      }
    } catch {}
  }

  protected onInput(ev: Event) {
    const v = (ev.target as HTMLInputElement).value || '';
    this.input.set(v);
    this.error.set('');
  }

  protected submit() {
    if (this.input() === this.SECRET) {
      this.loggedIn.set(true);
      try { localStorage.setItem('pondulu_unlocked', '1'); } catch {}
      this.error.set('');
    } else {
      this.error.set('Invalid secret key');
    }
  }

  protected logout() {
    this.loggedIn.set(false);
    this.input.set('');
    try { localStorage.removeItem('pondulu_unlocked'); } catch {}
  }
}
