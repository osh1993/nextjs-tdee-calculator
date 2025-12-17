import type { TdeeInput } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface TdeeFormProps {
  formData: TdeeInput
  onChange: (field: keyof TdeeInput, value: string | number | undefined) => void
  onCalculate: () => void
  errors: string[]
}

export default function TdeeForm({ formData, onChange, onCalculate, errors }: TdeeFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>TDEE 계산기</CardTitle>
        <CardDescription>기초 정보를 입력하여 일일 에너지 소비량을 계산하세요</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 성별 */}
        <div className="space-y-2">
          <Label htmlFor="gender">성별</Label>
          <Select value={formData.gender} onValueChange={(value) => onChange('gender', value)}>
            <SelectTrigger id="gender">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">남성</SelectItem>
              <SelectItem value="female">여성</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* 나이 */}
        <div className="space-y-2">
          <Label htmlFor="age">나이 (세)</Label>
          <Input
            id="age"
            type="number"
            value={formData.age}
            onChange={(e) => onChange('age', parseInt(e.target.value) || 0)}
            min={15}
            max={100}
          />
        </div>

        {/* 체중 */}
        <div className="space-y-2">
          <Label htmlFor="weight">체중 (kg)</Label>
          <Input
            id="weight"
            type="number"
            value={formData.weight}
            onChange={(e) => onChange('weight', parseFloat(e.target.value) || 0)}
            min={30}
            max={300}
            step={0.1}
          />
        </div>

        {/* 키 */}
        <div className="space-y-2">
          <Label htmlFor="height">키 (cm)</Label>
          <Input
            id="height"
            type="number"
            value={formData.height}
            onChange={(e) => onChange('height', parseFloat(e.target.value) || 0)}
            min={130}
            max={250}
            step={0.1}
          />
        </div>

        {/* 활동량 */}
        <div className="space-y-2">
          <Label htmlFor="activity">활동량</Label>
          <Select value={formData.activityLevel} onValueChange={(value) => onChange('activityLevel', value)}>
            <SelectTrigger id="activity">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sedentary">비활동적 (거의 운동 안 함)</SelectItem>
              <SelectItem value="light">가벼운 활동 (주 1-3일)</SelectItem>
              <SelectItem value="moderate">보통 활동 (주 3-5일)</SelectItem>
              <SelectItem value="active">높은 활동 (주 6-7일)</SelectItem>
              <SelectItem value="veryActive">매우 높은 활동 (하루 2회 운동)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* 체지방률 (선택) */}
        <div className="space-y-2">
          <Label htmlFor="bodyFat">체지방률 (%, 선택사항)</Label>
          <Input
            id="bodyFat"
            type="number"
            value={formData.bodyFat || ''}
            onChange={(e) => onChange('bodyFat', parseFloat(e.target.value) || undefined)}
            min={3}
            max={60}
            step={0.1}
            placeholder="선택사항"
          />
        </div>

        {/* 에러 메시지 */}
        {errors.length > 0 && (
          <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            <ul className="list-disc list-inside space-y-1">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        {/* 계산 버튼 */}
        <Button onClick={onCalculate} className="w-full">
          계산하기
        </Button>
      </CardContent>
    </Card>
  )
}
