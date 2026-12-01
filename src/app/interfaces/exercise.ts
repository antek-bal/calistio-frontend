import { ExerciseMuscle } from "./exercise-muscle";

export interface Exercise {
    id: number,
    name: string,
    description: string,
    muscles: ExerciseMuscle[]
}
