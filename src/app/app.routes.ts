import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Form } from './form/form';
import { Project } from './project/project';
import { Table } from './project/table/table';

export const routes: Routes = [
  {path:'home',component:Home},
  {path:'form',component:Form},
  {path:'project',component:Project},
  {path:'project/table',component:Table}
];
