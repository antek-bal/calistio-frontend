import { EngagementType } from "../enums/engagement-type";
import { MuscleRole } from "../enums/muscle-role";

export interface ExerciseMuscle {
    muscleId: number;
    muscleName: string;
    engagementType: EngagementType;
    muscleRole: MuscleRole;
}
