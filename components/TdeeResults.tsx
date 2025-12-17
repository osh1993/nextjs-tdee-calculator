import type { TdeeResult } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface TdeeResultsProps {
  result: TdeeResult
}

export default function TdeeResults({ result }: TdeeResultsProps) {
  // BMI 분류에 따른 배지 색상
  const getBmiVariant = (category: string) => {
    if (category === '저체중') return 'secondary'
    if (category === '정상') return 'default'
    if (category === '과체중') return 'secondary'
    return 'destructive'
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">계산 결과</h2>
        <p className="text-muted-foreground">당신의 건강 지표입니다</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* BMR 카드 */}
        <Card>
          <CardHeader>
            <CardTitle>기초대사량 (BMR)</CardTitle>
            <CardDescription>휴식 시 소모 칼로리</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{result.bmr.toLocaleString()} kcal</p>
            <p className="text-sm text-muted-foreground mt-2">하루 기본 에너지 소비량</p>
          </CardContent>
        </Card>

        {/* TDEE 카드 */}
        <Card>
          <CardHeader>
            <CardTitle>총 에너지 소비량 (TDEE)</CardTitle>
            <CardDescription>활동량 포함 소모 칼로리</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{result.tdee.toLocaleString()} kcal</p>
            <p className="text-sm text-muted-foreground mt-2">하루 총 에너지 소비량</p>
          </CardContent>
        </Card>

        {/* BMI 카드 */}
        <Card>
          <CardHeader>
            <CardTitle>체질량 지수 (BMI)</CardTitle>
            <CardDescription>체중 대비 키의 비율</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <p className="text-3xl font-bold">{result.bmi}</p>
              <Badge variant={getBmiVariant(result.bmiCategory)}>{result.bmiCategory}</Badge>
            </div>
            <div className="mt-4 text-sm text-muted-foreground space-y-1">
              <p>저체중: &lt; 18.5</p>
              <p>정상: 18.5 - 24.9</p>
              <p>과체중: 25 - 29.9</p>
              <p>비만: ≥ 30</p>
            </div>
          </CardContent>
        </Card>

        {/* 이상 체중 카드 */}
        <Card>
          <CardHeader>
            <CardTitle>이상 체중 범위</CardTitle>
            <CardDescription>건강한 체중 범위</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {result.idealWeight.min.toFixed(1)} - {result.idealWeight.max.toFixed(1)} kg
            </p>
            <p className="text-sm text-muted-foreground mt-2">BMI 18.5-24.9 기준</p>
          </CardContent>
        </Card>
      </div>

      {/* 매크로 영양소 카드 */}
      <Card>
        <CardHeader>
          <CardTitle>매크로 영양소 권장량</CardTitle>
          <CardDescription>하루 권장 섭취량 (TDEE 기준)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-primary/5 rounded-lg">
              <p className="text-sm text-muted-foreground">단백질</p>
              <p className="text-2xl font-bold mt-1">{result.macros.protein}g</p>
              <p className="text-xs text-muted-foreground mt-1">{(result.macros.protein * 4).toFixed(0)} kcal</p>
            </div>
            <div className="text-center p-4 bg-secondary/5 rounded-lg">
              <p className="text-sm text-muted-foreground">지방</p>
              <p className="text-2xl font-bold mt-1">{result.macros.fat}g</p>
              <p className="text-xs text-muted-foreground mt-1">{(result.macros.fat * 9).toFixed(0)} kcal</p>
            </div>
            <div className="text-center p-4 bg-accent/5 rounded-lg">
              <p className="text-sm text-muted-foreground">탄수화물</p>
              <p className="text-2xl font-bold mt-1">{result.macros.carbs}g</p>
              <p className="text-xs text-muted-foreground mt-1">{(result.macros.carbs * 4).toFixed(0)} kcal</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
