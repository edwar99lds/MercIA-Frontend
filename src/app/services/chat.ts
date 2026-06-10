import { Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  private api = 'http://127.0.0.1:8000';

  constructor(
    private http: HttpClient
  ) { }

  enviarPregunta(pregunta: string) {

    return this.http.post<any>(
      `${this.api}/chat`,
      {
        pregunta: pregunta
      }
    );
  }

}