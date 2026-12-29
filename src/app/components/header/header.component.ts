import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PORTFOLIO_CONTENT } from '../../data/portfolio-content';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  readonly content = PORTFOLIO_CONTENT;
}
