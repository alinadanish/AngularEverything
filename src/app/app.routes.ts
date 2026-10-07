import { Routes } from '@angular/router';
import { HelloKittyCoinGrabComponent } from './hello-kitty-coin-grab/hello-kitty-coin-grab.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'coin-grab', component: HelloKittyCoinGrabComponent},
    { path: '**', redirectTo: '' }
];
