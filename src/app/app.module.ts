import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { routes } from './app.routes';
import { App } from './app'
import { Chat } from './chat/chat';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Socket } from './services/socket';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    App,
    Chat,
    FormsModule,
    CommonModule
  ],
  providers: [Socket],
  bootstrap: [App]
})
export class AppModule { }
