import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './views/page-not-found/page-not-found.component';
import { ExerciseDetailsComponent } from './views/exercise-details/exercise-details.component';
import { ExerciseListComponent } from './views/exercise-list/exercise-list.component';
import { ExerciseTreeComponent } from './views/exercise-tree/exercise-tree.component';
import { HomePageComponent } from './views/home-page/home-page.component';
import { ProfileComponent } from './views/profile/profile.component';
import { WorkoutPlansComponent } from './views/workout-plans/workout-plans.component';
import { WorkoutPlanDetailsComponent } from './views/workout-plan-details/workout-plan-details.component';
import { WorkoutHistoryComponent } from './views/workout-history/workout-history.component';
import { WorkoutDetailsComponent } from './views/workout-details/workout-details.component';
import { WorkoutActiveComponent } from './views/workout-active/workout-active.component';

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
        path: 'exercises/tree',
        component: ExerciseTreeComponent
    },
    {
        path: 'exercises/:id',
        component: ExerciseDetailsComponent
    },
    {
        path: 'profile',
        component: ProfileComponent
    },
    {
        path: 'profile/plans',
        component: WorkoutPlansComponent
    },
    {
        path: 'profile/plans/:id',
        component: WorkoutPlanDetailsComponent
    },
    {
        path: 'profile/workouts',
        component: WorkoutHistoryComponent
    },
    {
        path: 'profile/workouts/active',
        component: WorkoutActiveComponent
    },
    {
        path: 'profile/workouts/:id',
        component: WorkoutDetailsComponent
    },
    {
        path: '**',
        component: PageNotFoundComponent
    }
];
