import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Navbar, Sidebar } from '@university-portal/layout';
@Component({
  imports: [RouterModule, Navbar, Sidebar],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'app-shell';
}
