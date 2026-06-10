import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { ChatService } from '../../services/chat';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class ChatComponent {

  pregunta = '';

  mensajes: any[] = [
    {
      tipo: 'bot',
      texto: '¡Hola! 👋 Soy MercIA, tu asistente virtual de Mercaldas. ¿En qué puedo ayudarte hoy?'
    }
  ];

  cargando = false;

  constructor(
    private chatService: ChatService
  ) {}

  trackByIndex(index: number): number {
    return index;
  }

  enviar() {

    if (!this.pregunta.trim()) {
      return;
    }

    const texto = this.pregunta;

    console.clear();

    console.log('================================');
    console.log('PREGUNTA ENVIADA');
    console.log(texto);
    console.log(
      'Hora:',
      new Date().toLocaleTimeString()
    );

    const inicio = performance.now();

    this.mensajes.push({
      tipo: 'user',
      texto
    });

    this.pregunta = '';

    this.cargando = true;

    this.chatService
      .enviarPregunta(texto)
      .subscribe({

        next: (res) => {

          const fin = performance.now();

          console.log('================================');
          console.log('RESPUESTA RECIBIDA');

          console.log(
            'Tiempo total frontend:',
            ((fin - inicio) / 1000).toFixed(2),
            'segundos'
          );

          this.cargando = false;

          this.mensajes.push({
            tipo: 'bot',
            texto: res.respuesta
          });

          console.log('MENSAJES ACTUALES');
          console.table(this.mensajes);

          this.scrollAlFinal();
        },

        error: (error) => {

          const fin = performance.now();

          console.error('================================');
          console.error('ERROR');

          console.error(
            'Tiempo hasta error:',
            ((fin - inicio) / 1000).toFixed(2),
            'segundos'
          );

          console.error(error);

          this.cargando = false;

          this.mensajes.push({
            tipo: 'bot',
            texto: 'Ocurrió un error al consultar MercIA.'
          });

          this.scrollAlFinal();
        }

      });

  }

  private scrollAlFinal() {

    requestAnimationFrame(() => {

      const chat =
        document.querySelector('.chat');

      if (chat) {

        chat.scrollTop =
          chat.scrollHeight;

      }

    });

  }

}