import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
// import { NxWelcome } from './nx-welcome';
import { Sidebar } from '@university-portal/layout';
@Component({
  imports: [RouterModule, Sidebar],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'mfe-academics';
}
