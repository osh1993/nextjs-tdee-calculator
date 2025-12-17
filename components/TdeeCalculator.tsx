'use client'

import { useState } from 'react'
import type { TdeeInput, TdeeResult } from '@/lib/types'
import { calculateAllMetrics, validateTdeeInput } from '@/lib/tdee-calculator'
import TdeeForm from '@/components/TdeeForm'
import TdeeResults from '@/components/TdeeResults'

export default function TdeeCalculator() {
  // 폼 입력 상태
  const [formData, setFormData] = useState<TdeeInput>({
    gender: 'male',
    age: 30,
    weight: 70,
    height: 170,
    activityLevel: 'moderate',
    bodyFat: undefined,
  })

  // 계산 결과 상태
  const [result, setResult] = useState<TdeeResult | null>(null)

  // 에러 상태
  const [errors, setErrors] = useState<string[]>([])

  // 폼 필드 변경 핸들러
  const handleChange = (field: keyof TdeeInput, value: string | number | undefined) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  // 계산 실행 핸들러
  const handleCalculate = () => {
    // 유효성 검사
    const validationErrors = validateTdeeInput(formData)
    if (validationErrors.length > 0) {
      setErrors(validationErrors)
      setResult(null)
      return
    }

    // 계산 수행
    const calculatedResult = calculateAllMetrics(formData)
    setResult(calculatedResult)
    setErrors([])
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* 폼 */}
        <TdeeForm
          formData={formData}
          onChange={handleChange}
          onCalculate={handleCalculate}
          errors={errors}
        />

        {/* 결과 (계산 후에만 표시) */}
        {result && <TdeeResults result={result} />}
      </div>
    </div>
  )
}
