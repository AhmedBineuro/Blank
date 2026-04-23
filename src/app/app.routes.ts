import { Routes } from '@angular/router';
import { Login } from './components/login';
import { Missing } from './components/missing';
import { Feed } from './components/feed';
import { Home } from './components/home';
import { Calculator } from './components/calculator';
import { About } from './components/about';

export const routes: Routes = [
    {path:'',component:Login},
    {
        path:'feed',
        component:Feed,
        children:[
            {path:'',redirectTo:'home',pathMatch:'full'},
            {path:'home',component:Home},
            {path:'calculator',component:Calculator},
            {path:'about',component:About}
        ]
    },
    {path:'**',component:Missing}
];
