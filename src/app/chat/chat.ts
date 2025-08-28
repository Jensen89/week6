import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Socket } from '../services/socket';

@Component({
  selector: 'app-chat',
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class Chat implements OnInit, OnDestroy {
  
  message: string = '';
  messages: string[] = [];

  constructor(private socket: Socket) {}

  ngOnInit() {
    this.socket.connect();

    this.socket.onMessage().subscribe((message: string) => {
      this.messages.push(message);
    });
  }

  sendMessage() {
    if (this.message.trim()) {
      this.socket.sendMessage(this.message);
      this.message = '';
    }
  }

  ngOnDestroy() {
    this.socket.disconnect();
  }

}
