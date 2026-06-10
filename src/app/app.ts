import { Component } from '@angular/core';

import { ChatComponent } from './pages/chat/chat';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ChatComponent
  ],
  template: `<app-chat />`
})
export class App {
}
