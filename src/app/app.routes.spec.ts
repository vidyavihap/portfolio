import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { PORTFOLIO_CONTENT } from './data/portfolio-content';

describe('Portfolio routes', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideRouter(routes)]
    }).compileComponents();
  });

  it('renders the corresponding page when each header route is opened', async () => {
    const harness = await RouterTestingHarness.create();
    const pages = [
      ['/home', `${PORTFOLIO_CONTENT.profile.firstName} ${PORTFOLIO_CONTENT.profile.lastName}`],
      ['/about', PORTFOLIO_CONTENT.about.heading],
      ['/expertise', PORTFOLIO_CONTENT.expertise.heading],
      ['/experience', PORTFOLIO_CONTENT.experience.heading],
      ['/education', PORTFOLIO_CONTENT.education.heading],
      ['/recommendations', PORTFOLIO_CONTENT.recommendations.heading],
      ['/contact', PORTFOLIO_CONTENT.contact.heading]
    ] as const;

    for (const [url, expectedContent] of pages) {
      await harness.navigateByUrl(url);
      expect(harness.routeNativeElement?.textContent).toContain(expectedContent);
    }
  });
});