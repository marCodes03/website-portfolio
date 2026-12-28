import { Component, afterNextRender } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { ThemeToggleComponent } from './components/theme-toggle/theme-toggle.component';
import { ChatBotComponent } from './components/chat-bot/chat-bot.component';
import { ToastComponent } from './components/toast/toast.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    ThemeToggleComponent,
    ChatBotComponent,
    ToastComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor() {
    afterNextRender(() => {
      // Keyboard users get instant scrolling so focus lands on screen at once (see styles.css, html.kbd).
      const root = document.documentElement;
      document.addEventListener('keydown', (e) => { if (e.key === 'Tab') root.classList.add('kbd'); }, true);
      document.addEventListener('pointerdown', () => root.classList.remove('kbd'), true);
    });
  }

  /** `<base href="/">` would send a plain "#main-content" link to the home page, so move focus here instead. */
  skipToMain(event: Event) {
    event.preventDefault();
    document.getElementById('main-content')?.focus();
  }
}
