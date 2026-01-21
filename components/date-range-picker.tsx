"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"
import { addDays, format, startOfToday, subDays } from "date-fns"
import { ko } from "date-fns/locale"
import type { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export type DatePreset = {
  label: string
  value: () => DateRange
}

export const defaultDatePresets: DatePreset[] = [
  {
    label: "오늘",
    value: () => {
      const today = startOfToday()
      return { from: today, to: today }
    },
  },
  {
    label: "1주일",
    value: () => {
      const today = startOfToday()
      return { from: subDays(today, 6), to: today }
    },
  },
  {
    label: "2주일",
    value: () => {
      const today = startOfToday()
      return { from: subDays(today, 13), to: today }
    },
  },
  {
    label: "1개월",
    value: () => {
      const today = startOfToday()
      return { from: subDays(today, 29), to: today }
    },
  },
  {
    label: "3개월",
    value: () => {
      const today = startOfToday()
      return { from: subDays(today, 89), to: today }
    },
  },
]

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

export function DateRangePicker({
  className,
  date: controlledDate,
  onDateChange,
  presets = defaultDatePresets,
  numberOfMonths = 2,
  placeholder = "날짜 선택",
  align = "start",
  width = "w-[300px]",
}: DateRangePickerProps) {
  const [internalDate, setInternalDate] = React.useState<DateRange | undefined>({
    from: subDays(startOfToday(), 18),
    to: startOfToday(),
  })

  // Controlled vs Uncontrolled
  const date = controlledDate !== undefined ? controlledDate : internalDate
  const setDate = (newDate: DateRange | undefined) => {
    if (controlledDate === undefined) {
      setInternalDate(newDate)
    }
    onDateChange?.(newDate)
  }

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            size="sm"
            className={cn(width, "justify-start text-left font-normal", !date && "text-muted-foreground")}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "yyyy년 M월 d일", { locale: ko })} -{" "}
                  {format(date.to, "yyyy년 M월 d일", { locale: ko })}
                </>
              ) : (
                format(date.from, "yyyy년 M월 d일", { locale: ko })
              )
            ) : (
              <span>{placeholder}</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align={align}>
          <div className="flex">
            {/* 프리셋 버튼들 */}
            {presets.length > 0 && (
              <div className="flex flex-col gap-1 border-r p-3">
                <div className="text-xs font-semibold text-muted-foreground mb-1 px-2">빠른 선택</div>
                {presets.map((preset) => (
                  <Button
                    key={preset.label}
                    variant="ghost"
                    size="sm"
                    className="justify-start font-normal"
                    onClick={() => setDate(preset.value())}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
            )}
            {/* 캘린더 */}
            <div>
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={date?.from}
                selected={date}
                onSelect={setDate}
                numberOfMonths={numberOfMonths}
                locale={ko}
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

// 레거시 호환성을 위한 별칭
export const CalendarDateRangePicker = DateRangePicker

