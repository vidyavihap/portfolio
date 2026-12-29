import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactComponent } from './contact.component';
import { environment } from '../../../environments/environment';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    httpTestingController = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => httpTestingController.verify());

  it('should not submit an invalid form', () => {
    component.submit();

    expect(component.status).toBe('idle');
    httpTestingController.expectNone(environment.contactApiUrl);
  });

  it('should post a valid message and show success after the API confirms delivery', () => {
    component.form.setValue({
      name: 'Portfolio visitor',
      email: 'visitor@example.com',
      subject: 'Frontend role',
      message: 'I would like to discuss a frontend opportunity.',
      website: ''
    });

    component.submit();

    const request = httpTestingController.expectOne(environment.contactApiUrl);
    expect(request.request.method).toBe('POST');
    expect(component.status).toBe('sending');
    request.flush({ message: 'Your message has been sent.' });

    expect(component.status).toBe('success');
  });

  it('should show an error when the API cannot deliver the message', () => {
    component.form.setValue({
      name: 'Portfolio visitor',
      email: 'visitor@example.com',
      subject: 'Frontend role',
      message: 'I would like to discuss a frontend opportunity.',
      website: ''
    });

    component.submit();
    httpTestingController.expectOne(environment.contactApiUrl).flush({}, { status: 503, statusText: 'Service unavailable' });

    expect(component.status).toBe('error');
  });
});