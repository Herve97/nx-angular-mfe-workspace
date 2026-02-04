import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'lib-navbar',
  imports: [],
  template: `
    <nav class="relative flex flex-wrap px-6 text-white items-center gap-4 bg-black">
      <div class="container mx-auto flex items-center gap-8">
         <h1>University Portal</h1>
         <ul class="flex gap-4">
          <li>
            <a class="" routerLink="/">Academics</a>
          </li>
          <li>
            <a class="" routerLink="/">Finance</a>
          </li>
          <li>
            <a class="" routerLink="/">Student Affairs</a>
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
