export type Gender = 'male' | 'female'

export type ActivityLevel =
  | 'sedentary'      // 비활동적 (1.2)
  | 'light'          // 가벼운 활동 (1.375)
  | 'moderate'       // 보통 활동 (1.55)
  | 'active'         // 높은 활동 (1.725)
  | 'veryActive'     // 매우 높은 활동 (1.9)

export interface TdeeInput {
  gender: Gender
  age: number        // 나이 (15-100)
  weight: number     // 체중 (kg, 30-300)
  height: number     // 키 (cm, 130-250)
  activityLevel: ActivityLevel
  bodyFat?: number   // 체지방률 (%, 3-60, 선택사항)
}

export interface TdeeResult {
  bmr: number        // 기초대사량 (kcal/day)
  tdee: number       // 총 에너지 소비량 (kcal/day)
  bmi: number        // BMI 지수
  bmiCategory: string  // BMI 분류 (저체중, 정상, 과체중, 비만)
  idealWeight: {
    min: number      // 이상 체중 최소값 (kg)
    max: number      // 이상 체중 최대값 (kg)
  }
  macros: {
    protein: number  // 단백질 (g/day)
    fat: number      // 지방 (g/day)
    carbs: number    // 탄수화물 (g/day)
  }
}
