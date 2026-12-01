import { Injectable } from '@angular/core';
import { EngagementType } from '../enums/engagement-type';
import { MuscleRole } from '../enums/muscle-role';
import { Exercise } from '../interfaces/exercise';

@Injectable({
  providedIn: 'root',
})
export class ExerciseService {
  public exercises: Exercise[] = [
    {
      id: 1,
      name: "Pull-up",
      description: "",
      muscles: [
        {
          muscleId: 1,
          muscleName: "Lats",
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 2,
          muscleName: "Upper back",
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 3,
          muscleName: "Biceps",
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 4,
          muscleName: "Forearms",
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 5,
          muscleName: "Rear delts",
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 6,
          muscleName: "Core",
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
        {
          muscleId: 7,
          muscleName: "Lower back",
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
      ]
    },
    {
      id: 2,
      name: 'Push-up',
      description: '',
      muscles: [
        {
          muscleId: 8,
          muscleName: 'Chest',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 9,
          muscleName: 'Triceps',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 10,
          muscleName: 'Front delts',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 6,
          muscleName: 'Core',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
        {
          muscleId: 2,
          muscleName: 'Upper back',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
      ],
    },
    {
      id: 3,
      name: 'Chest dip',
      description: '',
      muscles: [
        {
          muscleId: 8,
          muscleName: 'Chest',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 9,
          muscleName: 'Triceps',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 10,
          muscleName: 'Front delts',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 6,
          muscleName: 'Core',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
        {
          muscleId: 2,
          muscleName: 'Upper back',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
      ],
    },
    {
      id: 4,
      name: 'Diamond push-up',
      description: '',
      muscles: [
        {
          muscleId: 9,
          muscleName: 'Triceps',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 8,
          muscleName: 'Chest',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 10,
          muscleName: 'Front delts',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 6,
          muscleName: 'Core',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
      ],
    },
    {
      id: 5,
      name: 'Tricep dip',
      description: '',
      muscles: [
        {
          muscleId: 9,
          muscleName: 'Triceps',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 10,
          muscleName: 'Front delts',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 8,
          muscleName: 'Chest',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 6,
          muscleName: 'Core',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
        {
          muscleId: 2,
          muscleName: 'Upper back',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
      ],
    },
    {
      id: 6,
      name: 'Chin-up',
      description: '',
      muscles: [
        {
          muscleId: 1,
          muscleName: 'Lats',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 3,
          muscleName: 'Biceps',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 2,
          muscleName: 'Upper back',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 4,
          muscleName: 'Forearms',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 5,
          muscleName: 'Rear delts',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 6,
          muscleName: 'Core',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
      ],
    },
    {
      id: 7,
      name: 'Pike push-up',
      description: '',
      muscles: [
        {
          muscleId: 10,
          muscleName: 'Front delts',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 9,
          muscleName: 'Triceps',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 11,
          muscleName: 'Side delts',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 12,
          muscleName: 'Upper chest',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 2,
          muscleName: 'Upper back',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 6,
          muscleName: 'Core',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
      ],
    },
    {
      id: 8,
      name: 'Australian pull-up (Overhand)',
      description: '',
      muscles: [
        {
          muscleId: 2,
          muscleName: 'Upper back',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 5,
          muscleName: 'Rear delts',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 1,
          muscleName: 'Lats',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 3,
          muscleName: 'Biceps',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 4,
          muscleName: 'Forearms',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 6,
          muscleName: 'Core',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
        {
          muscleId: 7,
          muscleName: 'Lower back',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
      ],
    },
    {
      id: 9,
      name: 'Australian pull-up (Wide underhand)',
      description: '',
      muscles: [
        {
          muscleId: 2,
          muscleName: 'Upper back',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 1,
          muscleName: 'Lats',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 3,
          muscleName: 'Biceps',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 5,
          muscleName: 'Rear delts',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 4,
          muscleName: 'Forearms',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 6,
          muscleName: 'Core',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
        {
          muscleId: 7,
          muscleName: 'Lower back',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
      ],
    },
    {
      id: 10,
      name: 'Hanging knee raise',
      description: '',
      muscles: [
        {
          muscleId: 6,
          muscleName: 'Core',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 13,
          muscleName: 'Hip flexors',
          engagementType: EngagementType.DYNAMIC,
          muscleRole: MuscleRole.PRIMARY,
        },
        {
          muscleId: 4,
          muscleName: 'Forearms',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.SECONDARY,
        },
        {
          muscleId: 1,
          muscleName: 'Lats',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
        {
          muscleId: 2,
          muscleName: 'Upper back',
          engagementType: EngagementType.ISOMETRIC,
          muscleRole: MuscleRole.STABILIZER,
        },
      ],
    },
  ];

  public getExerciseById(id: number): Exercise | undefined {
    return this.exercises.find((ex) => ex.id === id);
  }

  public deleteExercise(id: number): void {
    this.exercises = this.exercises.filter((ex) => ex.id !== id);
  }
}
