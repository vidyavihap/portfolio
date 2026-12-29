import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PORTFOLIO_CONTENT } from '../../data/portfolio-content';
import { formatExperienceDuration, getTotalExperienceMonths } from '../../utils/work-experience';

type PortfolioPage = 'home' | 'about' | 'expertise' | 'experience' | 'education' | 'recommendations';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly content = PORTFOLIO_CONTENT;
  readonly page = (inject(ActivatedRoute, { optional: true })?.snapshot.data['page'] ?? 'home') as PortfolioPage;
  readonly experienceDuration = formatExperienceDuration(
    getTotalExperienceMonths(PORTFOLIO_CONTENT.experience.roles)
  );
}
