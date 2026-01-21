# DateRangePicker 컴포넌트

날짜 범위를 선택할 수 있는 공통 컴포넌트입니다. 프리셋 버튼과 달력을 제공하여 사용자가 쉽게 날짜 범위를 선택할 수 있습니다.

## 기본 사용법

### 1. Uncontrolled Component (내부 상태 관리)

```tsx
import { DateRangePicker } from "@/components/date-range-picker"

export default function MyPage() {
  return <DateRangePicker onDateChange={(date) => console.log(date)} />
}
```

### 2. Controlled Component (외부 상태 관리)

```tsx
import { useState } from "react"
import { DateRangePicker } from "@/components/date-range-picker"
import type { DateRange } from "react-day-picker"

export default function MyPage() {
  const [date, setDate] = useState<DateRange | undefined>()

  return <DateRangePicker date={date} onDateChange={setDate} />
}
```

## Props

| Prop | Type | Default | 설명 |
|------|------|---------|------|
| `className` | `string` | - | 컴포넌트 wrapper에 적용할 추가 CSS 클래스 |
| `date` | `DateRange \| undefined` | - | Controlled mode에서 사용하는 날짜 범위 값 |
| `onDateChange` | `(date: DateRange \| undefined) => void` | - | 날짜가 변경될 때 호출되는 콜백 함수 |
| `presets` | `DatePreset[]` | `defaultDatePresets` | 빠른 선택 프리셋 목록 |
| `numberOfMonths` | `1 \| 2` | `2` | 표시할 달력 개수 |
| `placeholder` | `string` | `"날짜 선택"` | 날짜가 선택되지 않았을 때 표시할 텍스트 |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Popover 정렬 위치 |
| `width` | `string` | `"w-[300px]"` | 버튼 너비 (Tailwind CSS 클래스) |

## 예제

### 커스텀 프리셋 사용

```tsx
import { DateRangePicker, type DatePreset } from "@/components/date-range-picker"
import { startOfToday, subDays } from "date-fns"

const customPresets: DatePreset[] = [
  {
    label: "최근 7일",
    value: () => ({
      from: subDays(startOfToday(), 6),
      to: startOfToday(),
    }),
  },
  {
    label: "최근 30일",
    value: () => ({
      from: subDays(startOfToday(), 29),
      to: startOfToday(),
    }),
  },
]

export default function MyPage() {
  return <DateRangePicker presets={customPresets} />
}
```

### 프리셋 없이 사용

```tsx
import { DateRangePicker } from "@/components/date-range-picker"

export default function MyPage() {
  return <DateRangePicker presets={[]} />
}
```

### 단일 달력 사용

```tsx
import { DateRangePicker } from "@/components/date-range-picker"

export default function MyPage() {
  return <DateRangePicker numberOfMonths={1} />
}
```

### 전체 너비로 표시

```tsx
import { DateRangePicker } from "@/components/date-range-picker"

export default function MyPage() {
  return <DateRangePicker width="w-full" />
}
```

### 커스텀 placeholder와 정렬

```tsx
import { DateRangePicker } from "@/components/date-range-picker"

export default function MyPage() {
  return (
    <DateRangePicker
      placeholder="기간을 선택하세요"
      align="end"
      width="w-[400px]"
    />
  )
}
```

## 기본 프리셋

`defaultDatePresets`를 사용하면 다음 프리셋이 제공됩니다:

- **오늘**: 오늘 날짜만
- **1주일**: 최근 7일 (오늘 포함)
- **2주일**: 최근 14일 (오늘 포함)
- **1개월**: 최근 30일 (오늘 포함)
- **3개월**: 최근 90일 (오늘 포함)

## 타입 정의

```tsx
export type DatePreset = {
  label: string
  value: () => DateRange
}

type DateRangePickerProps = {
  className?: string
  date?: DateRange
  onDateChange?: (date: DateRange | undefined) => void
  presets?: DatePreset[]
  numberOfMonths?: 1 | 2
  placeholder?: string
  align?: "start" | "center" | "end"
  width?: string
}
```

## 레거시 호환성

기존 코드와의 호환성을 위해 `CalendarDateRangePicker`라는 별칭도 제공됩니다:

```tsx
import { CalendarDateRangePicker } from "@/components/date-range-picker"
// DateRangePicker와 동일하게 동작합니다
```

## 사용 중인 페이지

- `/dashboard` - 대시보드 페이지
- `/settlements` - 정산 페이지
- 기타 날짜 범위 필터가 필요한 모든 페이지에서 사용 가능
