import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'lib-sidebar',
  imports: [],
  template: `
    <p>
      sidebar works!
    </p>
  `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {

}
