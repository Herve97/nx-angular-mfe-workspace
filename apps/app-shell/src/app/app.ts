import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Navbar } from '@university-portal/layout';
@Component({
  imports: [RouterModule, Navbar],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'app-shell';
}
