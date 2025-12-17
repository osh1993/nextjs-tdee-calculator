import type { Gender, ActivityLevel, TdeeInput, TdeeResult } from '@/lib/types'

// 활동량 계수 매핑
const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9,
}

// BMR 계산 (Mifflin-St Jeor 공식)
export function calculateBMR(gender: Gender, age: number, weight: number, height: number): number {
  const base = 10 * weight + 6.25 * height - 5 * age
  return gender === 'male' ? base + 5 : base - 161
}

// TDEE 계산
export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return bmr * ACTIVITY_MULTIPLIERS[activityLevel]
}

// BMI 계산
export function calculateBMI(weight: number, height: number): number {
  const heightInMeters = height / 100
  return weight / (heightInMeters * heightInMeters)
}

// BMI 분류
export function classifyBMI(bmi: number): string {
  if (bmi < 18.5) return '저체중'
  if (bmi < 25) return '정상'
  if (bmi < 30) return '과체중'
  return '비만'
}

// 이상 체중 범위 계산
export function calculateIdealWeight(height: number): { min: number; max: number } {
  const heightInMeters = height / 100
  const heightSquared = heightInMeters * heightInMeters
  return {
    min: 18.5 * heightSquared,
    max: 24.9 * heightSquared,
  }
}

// 매크로 영양소 계산
export function calculateMacros(tdee: number, weight: number): { protein: number; fat: number; carbs: number } {
  const proteinGrams = weight * 2.0  // 체중 1kg당 2g (고단백)
  const fatGrams = (tdee * 0.25) / 9  // 총 칼로리의 25%를 지방으로

  const proteinCalories = proteinGrams * 4
  const fatCalories = fatGrams * 9
  const carbsCalories = tdee - proteinCalories - fatCalories
  const carbsGrams = carbsCalories / 4

  return {
    protein: Math.round(proteinGrams * 10) / 10,
    fat: Math.round(fatGrams * 10) / 10,
    carbs: Math.round(carbsGrams * 10) / 10,
  }
}

// 입력 유효성 검사
export function validateTdeeInput(input: TdeeInput): string[] {
  const errors: string[] = []

  if (input.age < 15 || input.age > 100) {
    errors.push('나이는 15-100 사이여야 합니다')
  }

  if (input.weight < 30 || input.weight > 300) {
    errors.push('체중은 30-300kg 사이여야 합니다')
  }

  if (input.height < 130 || input.height > 250) {
    errors.push('키는 130-250cm 사이여야 합니다')
  }

  if (input.bodyFat !== undefined && (input.bodyFat < 3 || input.bodyFat > 60)) {
    errors.push('체지방률은 3-60% 사이여야 합니다')
  }

  return errors
}

// 전체 계산 수행
export function calculateAllMetrics(input: TdeeInput): TdeeResult {
  const bmr = calculateBMR(input.gender, input.age, input.weight, input.height)
  const tdee = calculateTDEE(bmr, input.activityLevel)
  const bmi = calculateBMI(input.weight, input.height)
  const bmiCategory = classifyBMI(bmi)
  const idealWeight = calculateIdealWeight(input.height)
  const macros = calculateMacros(tdee, input.weight)

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    bmi: Math.round(bmi * 10) / 10,
    bmiCategory,
    idealWeight: {
      min: Math.round(idealWeight.min * 10) / 10,
      max: Math.round(idealWeight.max * 10) / 10,
    },
    macros,
  }
}
