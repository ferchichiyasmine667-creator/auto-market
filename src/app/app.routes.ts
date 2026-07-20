import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Cars } from './cars/cars';
import { Moto } from './moto/moto';
import { Pieces } from './pieces/pieces';
import { Accessoires } from './accessoires/accessoires';
import { Pneus } from './pneus/pneus';
import { Batteries } from './batteries/batteries';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'cars', component: Cars },
    { path: 'moto', component: Moto },
    { path: 'pieces', component: Pieces },
    { path: 'accessoires', component: Accessoires },
    { path: 'pneus', component: Pneus},
    {path: 'batteries', component: Batteries}
];
