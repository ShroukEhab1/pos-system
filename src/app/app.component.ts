import { Component, inject } from '@angular/core';
import { LayoutService } from './core/services/layout.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'pos-system';
  readonly layoutService = inject(LayoutService);
}
