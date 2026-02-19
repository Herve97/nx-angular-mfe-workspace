import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterLink, RouterLinkActive } from '@angular/router'

@Component({
  selector: 'lib-sidebar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <ul class="text-lg cursor-pointer">
      <li class="side" routerLinkActive="side-active">
        <a class="block p-4 font-bold" routerLink="/academics">Academics</a>
      </li>
      <li class="side" routerLinkActive="side-active">
        <a class="block p-4 font-bold" routerLink="/finance">Finance</a>
      </li>
      <li class="side" routerLinkActive="side-active">
        <a class="block p-4 font-bold" routerLink="/student-affairs">
          Student Affairs
        </a>
      </li>
    </ul>
  `,
  styles: `
    @reference "tailwindcss";

    :host{
       @apply block p-5 border-r-2 w-60 h-screen;
      .side{
        @apply flex items-center gap-2 py-2 my-1 px-3 hover:bg-gray-200 hover:text-gray-500 hover:rounded-sm;
      }

      .side-active{
        @apply bg-gray-100 text-gray-600 rounded-sm font-medium shadow-md hover:bg-gray-100 transform transition duration-300 ease-in-out;

        &:hover{
          @apply shadow-lg;
        }

        &:active{
          @apply scale-[0.98] shadow-sm;
        }
      }
    }

  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Sidebar {}
