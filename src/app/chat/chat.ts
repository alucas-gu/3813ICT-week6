import { Component, OnInit, signal } from '@angular/core';
import { Socket } from '../services/socket'
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat',
  styleUrl: './chat.css',
  templateUrl: './chat.html',
  imports: [FormsModule],
})
export class Chat implements OnInit {
  messagecontent: string = '';
  messages = signal<string[]>([]);
  ioConnection: any;

  constructor(private socket: Socket) {}

  ngOnInit() {
    this.initIoConnection();
  }
  private initIoConnection() {
    this.socket.initSocket();
    // @ts-ignore
    this.ioConnection = this.socket.getMessage().subscribe((message: string) => {
      //add new message to message array
      this.messages.update((msgs) => [...msgs, message]);    });
  }
  protected chat() {
    if (this.messagecontent) {
      //check there is message to send
      this.socket.send(this.messagecontent);
      // @ts-ignore
      this.messagecontent = '';
    } else {
      console.log('no message');
    }
  }
}
