import { Routes } from '@angular/router';
import { DragonQuest } from './pages/DragonQuest';
import { App } from './app';
import { Persona } from './pages/Persona';

export const routes: Routes = [
  { path: '', component: Persona },

  { path: 'dragon-quest', component: DragonQuest },
  { path: 'persona', component: Persona },
];
