import { Routes } from '@angular/router';
import { ParentComponent } from './components/parent/parent.component';
import { ChildComponent } from './components/child/child.component';
import { CodingComponent } from './components/coding/coding.component';

export const routes: Routes = [
    {path:'main',loadComponent:()=>import('./components/main/main.component').then(m=>m.MainComponent)},
    {path:'parent',component:ParentComponent},
    {path:'coding',component:CodingComponent},
    {path:'',redirectTo:'main',pathMatch:'full'},
    {path:'child', component:ChildComponent}
];
