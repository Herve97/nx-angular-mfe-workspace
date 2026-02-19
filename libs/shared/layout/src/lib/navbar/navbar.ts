import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'lib-navbar',
  imports: [RouterLink],
  template: `
    <nav class="relative flex flex-wrap px-6 text-white items-center gap-4 bg-black">
      <div class="container mx-auto flex items-center gap-8">
         <h1 class="text-2xl cursor-pointer" routerLink="/home">University Portal</h1>
         <ul class="flex gap-4">
          <li class="cursor-pointer font-bold p-4 block">
            <a class="" routerLink="/academics">Academics</a>
          </li>
          <li class="cursor-pointer font-bold p-4 block">
            <a class="" routerLink="/finance">Finance</a>
          </li>
          <li class="cursor-pointer font-bold p-4 block">
            <a class="" routerLink="/student-affairs">Student Affairs</a>
          </li>
         </ul>
      </div>
    </nav>
  `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {

}
