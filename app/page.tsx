import type { Metadata } from 'next'
import TdeeCalculator from '@/components/TdeeCalculator'

export const metadata: Metadata = {
  title: 'TDEE 계산기 - 일일 에너지 소비량',
  description: 'BMR, TDEE, BMI, 매크로 영양소를 계산하는 건강 지표 계산기',
}

export default function Home() {
  return <TdeeCalculator />
}
