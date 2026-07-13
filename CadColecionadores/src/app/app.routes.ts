import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { CarroLst } from './components/carro-lst/carro-lst';
import { ColecionadorLst } from './components/colecionador-lst/colecionador-lst';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'carro',
        component: CarroLst
    },
    {
        path: 'colecionador',
        component: ColecionadorLst
    }
];
