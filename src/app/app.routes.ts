import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './views/page-not-found/page-not-found.component';
import { ExerciseDetailsComponent } from './views/exercise-details/exercise-details.component';
import { ExerciseListComponent } from './views/exercise-list/exercise-list.component';
import { HomePageComponent } from './views/home-page/home-page.component';

export const routes: Routes = [
    {
        path: '',
        component: HomePageComponent
    },
    {
        path: 'exercises',
        component: ExerciseListComponent
    },
    {
        path: 'exercises/:id',
        component: ExerciseDetailsComponent
    },
    {
        path: '**',
        component: PageNotFoundComponent
    }
];
