import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import io from "socket.io-client";
const SERVER_URL = "http://localhost:3000";

@Injectable({
  providedIn: "root",
})

export class Socket {
  private socket:any;
  constructor(){}

  //setup connection to socket server
  initSocket(){
    this.socket = io(SERVER_URL);
    return ()=>{this.socket.disconnect();}
  }

  //emit message to socket server
  send(message:string){
    this.socket.emit('message', message);
  }

  //listen for 'message' events from socket server
  getMessage(){
    return new Observable(observer=>{
      this.socket.on('message', (data:any) => {observer.next(data)
      });
    })
  }
}
