import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponent } from './home.component';
import { PORTFOLIO_CONTENT } from '../../data/portfolio-content';
import { formatExperienceDuration, getTotalExperienceMonths } from '../../utils/work-experience';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should expose the source-backed LinkedIn profile', () => {
    expect(component.content.profile.links.linkedin).toContain('vidyaviha-p-27b215b1');
  });

  it('should render the home page content only', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(component.page).toBe('home');
    expect(element.querySelector('.hero')).not.toBeNull();
    expect(element.querySelector('.timeline')).toBeNull();
  });

  it('should contain verified technical skill groups', () => {
    expect(component.content.expertise.groups.map((group) => group.label)).toEqual(['Frontend', 'Backend', 'Data', 'Platform']);
  });

  it('should render content from the shared portfolio constants', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h1')?.textContent?.trim().replace(/\s+/g, ' ')).toBe(`${PORTFOLIO_CONTENT.profile.firstName} ${PORTFOLIO_CONTENT.profile.lastName}`);
  });

  it('should calculate work experience to the month without double-counting overlaps', () => {
    const experienceMonths = getTotalExperienceMonths([
      { startMonth: '2020-01', endMonth: '2020-12' },
      { startMonth: '2020-06', endMonth: '2021-03' }
    ], new Date(2026, 11, 29));

    expect(experienceMonths).toBe(15);
    expect(formatExperienceDuration(experienceMonths)).toBe('1 year, 3 months');
  });

  it('should calculate profile experience from the work history dates', () => {
    const experienceMonths = getTotalExperienceMonths(
      PORTFOLIO_CONTENT.experience.roles,
      new Date(2026, 11, 29)
    );

    expect(formatExperienceDuration(experienceMonths)).toBe('9 years');
  });
});
