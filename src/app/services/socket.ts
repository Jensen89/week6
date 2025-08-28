import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { io, Socket as Chat } from 'socket.io-client';

@Injectable({
  providedIn: 'root'
})
export class Socket {
  private socket: Chat | null = null;
  private readonly SERVER_URL: string = 'http://localhost:3000';

  constructor() {}

  connect(): void {

    if (!this.socket) {
      this.socket = io(this.SERVER_URL);
    }

    this.socket.on('connect', () => {
      console.log('Connected to server');
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  sendMessage(message: string): void {
    if (this.socket) {
      this.socket.emit('message', message);
    }
  }

  onMessage(): Observable<string> {
    return new Observable<string>(observer => {
      if (this.socket) {
        this.socket.on('message', (message: string) => {
          observer.next(message);
        });
      }
    });
  }
}
