'use client'

import { addMonths, addYears, format, getDaysInMonth, startOfMonth } from 'date-fns'
import { enUS, ptBR } from 'date-fns/locale'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import React, { useRef, useState } from 'react'

import { cn } from '@/lib/utils'

type CalendarView = 'days' | 'months' | 'years'

type CalendarProps = {
	selectedDate?: Date
	onChange?: (date: Date) => void
	language?: 'enUS' | 'ptBR'
}

const YEARS_PER_PAGE = 12

const labels = {
	enUS: {
		calendar: 'Calendar',
		days: { previous: 'Previous Month', next: 'Next Month', title: 'Choose month' },
		months: { previous: 'Previous Year', next: 'Next Year', title: 'Choose year' },
		years: { previous: 'Previous Years', next: 'Next Years', title: 'Back to days' },
	},
	ptBR: {
		calendar: 'Calendário',
		days: { previous: 'Mês anterior', next: 'Próximo mês', title: 'Escolher mês' },
		months: { previous: 'Ano anterior', next: 'Próximo ano', title: 'Escolher ano' },
		years: { previous: 'Anos anteriores', next: 'Próximos anos', title: 'Voltar aos dias' },
	},
}

const navClassName =
	'cursor-pointer rounded bg-gray-200 px-2 py-1 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600'
const cellClassName = 'cursor-pointer rounded p-2 hover:bg-blue-100 dark:hover:bg-blue-900'
const selectedClassName = 'bg-blue-200 dark:bg-blue-800'

export const Calendar: React.FC<CalendarProps> = ({
	selectedDate,
	onChange,
	language = 'enUS',
}) => {
	const [currentDate, setCurrentDate] = useState<Date>(selectedDate || new Date())
	const [view, setView] = useState<CalendarView>('days')
	const [previousSelected, setPreviousSelected] = useState(selectedDate?.getTime())
	const titleRef = useRef<HTMLButtonElement>(null)

	// Follow the selection when it is changed from outside (e.g. typed in an input)
	if (selectedDate?.getTime() !== previousSelected) {
		setPreviousSelected(selectedDate?.getTime())
		if (selectedDate) setCurrentDate(selectedDate)
	}

	const locale = { ptBR, enUS }[language]
	const text = labels[language]

	const year = currentDate.getFullYear()
	const month = currentDate.getMonth()
	const firstYear = year - (year % YEARS_PER_PAGE)

	const navigate = (direction: 1 | -1) => {
		setCurrentDate((prev) => {
			if (view === 'days') return addMonths(prev, direction)
			return addYears(prev, direction * (view === 'months' ? 1 : YEARS_PER_PAGE))
		})
	}

	const changeView = (nextView: CalendarView) => {
		setView(nextView)
		// The clicked cell unmounts with its view, which would drop focus to <body>
		titleRef.current?.focus()
	}

	const handleTitleClick = () => {
		changeView(view === 'days' ? 'months' : view === 'months' ? 'years' : 'days')
	}

	const handleMonthClick = (monthIndex: number) => {
		setCurrentDate((prev) => addMonths(prev, monthIndex - prev.getMonth()))
		changeView('days')
	}

	const handleYearClick = (nextYear: number) => {
		setCurrentDate((prev) => addYears(prev, nextYear - prev.getFullYear()))
		changeView('months')
	}

	const title = {
		days: format(currentDate, 'MMMM yyyy', { locale }),
		months: String(year),
		years: `${firstYear} – ${firstYear + YEARS_PER_PAGE - 1}`,
	}[view]

	const daysInMonth = Array.from({
		length: getDaysInMonth(currentDate),
	}).map((_, i) => new Date(year, month, i + 1))

	const startDay = startOfMonth(currentDate).getDay()
	const weekdays = Array.from({ length: 7 }).map((_, i) =>
		format(new Date(2021, 0, i + 3), 'EEEEEE', { locale }),
	)

	return (
		<div
			data-slot="calendar"
			data-view={view}
			className="mx-auto max-w-sm min-w-80 rounded border p-4 shadow dark:border-gray-700"
			role="application"
			aria-label={text.calendar}
		>
			<div className="mb-4 flex items-center justify-between">
				<button
					type="button"
					className={navClassName}
					onClick={() => navigate(-1)}
					aria-label={text[view].previous}
				>
					<ChevronLeft />
				</button>
				<button
					type="button"
					ref={titleRef}
					className={cn(cellClassName, 'px-3 py-1 text-lg font-bold')}
					onClick={handleTitleClick}
					title={text[view].title}
					aria-live="polite"
				>
					{title}
				</button>
				<button
					type="button"
					className={navClassName}
					onClick={() => navigate(1)}
					aria-label={text[view].next}
				>
					<ChevronRight />
				</button>
			</div>

			{view === 'days' && (
				<div className="grid grid-cols-7 gap-2">
					{weekdays.map((day, index) => (
						<div key={index} className="text-center font-medium" aria-hidden="true">
							{day}
						</div>
					))}

					{Array.from({ length: startDay }).map((_, i) => (
						<div key={`empty-${i}`} aria-hidden="true"></div>
					))}

					{daysInMonth.map((date) => {
						const isSelected = date.toDateString() === selectedDate?.toDateString()
						return (
							<button
								type="button"
								key={date.toISOString()}
								className={cn(cellClassName, isSelected && selectedClassName)}
								onClick={() => onChange?.(date)}
								aria-label={format(date, 'MMMM do yyyy', { locale })}
								aria-pressed={isSelected}
							>
								{date.getDate()}
							</button>
						)
					})}
				</div>
			)}

			{view === 'months' && (
				<div className="grid grid-cols-3 gap-2">
					{Array.from({ length: 12 }).map((_, i) => {
						const date = new Date(year, i, 1)
						const isSelected =
							selectedDate?.getFullYear() === year && selectedDate.getMonth() === i
						return (
							<button
								type="button"
								key={i}
								className={cn(cellClassName, 'py-3', isSelected && selectedClassName)}
								onClick={() => handleMonthClick(i)}
								aria-label={format(date, 'MMMM yyyy', { locale })}
								aria-pressed={isSelected}
							>
								{format(date, 'MMM', { locale })}
							</button>
						)
					})}
				</div>
			)}

			{view === 'years' && (
				<div className="grid grid-cols-3 gap-2">
					{Array.from({ length: YEARS_PER_PAGE }).map((_, i) => {
						const cellYear = firstYear + i
						const isSelected = selectedDate?.getFullYear() === cellYear
						return (
							<button
								type="button"
								key={cellYear}
								className={cn(cellClassName, 'py-3', isSelected && selectedClassName)}
								onClick={() => handleYearClick(cellYear)}
								aria-pressed={isSelected}
							>
								{cellYear}
							</button>
						)
					})}
				</div>
			)}
		</div>
	)
}
