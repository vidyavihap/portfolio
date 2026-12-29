import { Component } from '@angular/core';
import { PORTFOLIO_CONTENT } from '../../data/portfolio-content';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  readonly content = PORTFOLIO_CONTENT;
}
