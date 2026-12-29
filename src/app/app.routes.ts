import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ContactComponent } from './components/contact/contact.component';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: '/home' },
    { path: 'home', component: HomeComponent, data: { page: 'home' } },
    { path: 'about', component: HomeComponent, data: { page: 'about' } },
    { path: 'expertise', component: HomeComponent, data: { page: 'expertise' } },
    { path: 'experience', component: HomeComponent, data: { page: 'experience' } },
    { path: 'education', component: HomeComponent, data: { page: 'education' } },
    { path: 'recommendations', component: HomeComponent, data: { page: 'recommendations' } },
    { path: 'contact', component: ContactComponent },
    { path: '**', pathMatch: 'full', redirectTo: '/home' }
];
