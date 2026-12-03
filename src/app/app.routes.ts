import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './views/page-not-found/page-not-found.component';
import { ExerciseDetailsComponent } from './views/exercise-details/exercise-details.component';
import { ExerciseListComponent } from './views/exercise-list/exercise-list.component';
import { HomePageComponent } from './views/home-page/home-page.component';
import { ExerciseFormComponent } from './views/exercise-form/exercise-form.component';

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
        path: 'exercises/new',
        component: ExerciseFormComponent
    },
    {
        path: 'exercises/:id',
        component: ExerciseDetailsComponent
    },
    {
        path: 'exercises/:id/edit',
        component: ExerciseFormComponent
    },
    {
        path: '**',
        component: PageNotFoundComponent
    }
];
