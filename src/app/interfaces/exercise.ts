import { ExerciseMuscle } from "./exercise-muscle";

export interface Exercise {
    id: string,
    name: string,
    description: string,
    muscles: ExerciseMuscle[]
}
