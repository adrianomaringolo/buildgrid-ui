'use client'

import { format, isValid, parse } from 'date-fns'
import { Calendar as CalendarIcon } from 'lucide-react'
import * as React from 'react'

import { cn } from '@/lib/utils'
import { Button } from '../button'
import { Calendar } from '../calendar'
import { Input } from '../input'
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from '../popover'

export interface DatePickerProps {
	date?: Date
	onDateChange?: (date: Date | undefined) => void
	placeholder?: string
	disabled?: boolean
	className?: string
	language?: 'enUS' | 'ptBR'
	buttonVariant?: 'default' | 'outline' | 'ghost' | 'link' | 'destructive' | 'secondary'
	id?: string
	name?: string
	'aria-label'?: string
}

const locales = {
	enUS: { pattern: 'MM/dd/yyyy', placeholder: 'MM/DD/YYYY', open: 'Open calendar' },
	ptBR: { pattern: 'dd/MM/yyyy', placeholder: 'DD/MM/AAAA', open: 'Abrir calendário' },
}

function toTime(date: Date | undefined) {
	return date && isValid(date) ? date.getTime() : undefined
}

function formatDate(date: Date | undefined, pattern: string) {
	return date && isValid(date) ? format(date, pattern) : ''
}

function parseDate(value: string, pattern: string) {
	const match = value.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$|^(\d{2})(\d{2})(\d{4})$/)
	if (!match) return undefined
	const parts = match.slice(1).filter(Boolean)
	const date = parse(parts.join('/'), pattern, new Date())
	return isValid(date) && date.getFullYear() >= 1000 ? date : undefined
}

export function DatePicker({
	date,
	onDateChange,
	placeholder,
	disabled = false,
	className,
	language = 'enUS',
	buttonVariant = 'outline',
	id,
	name,
	'aria-label': ariaLabel,
}: DatePickerProps) {
	const { pattern, ...text } = locales[language]
	const [open, setOpen] = React.useState(false)
	const [selectedDate, setSelectedDate] = React.useState(date)
	const [inputValue, setInputValue] = React.useState(() => formatDate(date, pattern))
	const [invalid, setInvalid] = React.useState(false)
	const [previous, setPrevious] = React.useState({ time: toTime(date), pattern })

	if (toTime(date) !== previous.time || pattern !== previous.pattern) {
		setPrevious({ time: toTime(date), pattern })
		// A prop that only echoes what was just typed must not rewrite the text mid-typing
		if (toTime(date) !== toTime(selectedDate) || pattern !== previous.pattern) {
			setSelectedDate(date)
			setInputValue(formatDate(date, pattern))
			setInvalid(false)
		}
	}

	const select = (newDate: Date | undefined) => {
		if (toTime(newDate) === toTime(selectedDate)) return
		setSelectedDate(newDate)
		onDateChange?.(newDate)
	}

	const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = event.target
		setInputValue(value)
		setInvalid(false)
		const parsed = parseDate(value, pattern)
		if (parsed) select(parsed)
	}

	const commitInput = () => {
		const parsed = parseDate(inputValue, pattern)
		if (parsed) setInputValue(format(parsed, pattern))
		setInvalid(!parsed && inputValue.trim() !== '')
		select(parsed)
	}

	const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
		if (event.key === 'Enter') {
			commitInput()
		} else if (event.key === 'ArrowDown') {
			event.preventDefault()
			setOpen(true)
		}
	}

	const handleCalendarSelect = (newDate: Date) => {
		setInputValue(format(newDate, pattern))
		setInvalid(false)
		select(newDate)
		setOpen(false)
	}

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverAnchor asChild>
				<div data-slot="date-picker" className={cn('relative w-[280px]', className)}>
					<Input
						data-slot="date-picker-input"
						id={id}
						name={name}
						aria-label={ariaLabel}
						aria-invalid={invalid || undefined}
						autoComplete="off"
						inputMode="numeric"
						disabled={disabled}
						placeholder={placeholder ?? text.placeholder}
						value={inputValue}
						onChange={handleInputChange}
						onBlur={commitInput}
						onKeyDown={handleKeyDown}
						className="aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive pr-10"
					/>
					<PopoverTrigger asChild>
						<Button
							type="button"
							variant={buttonVariant}
							size="icon"
							disabled={disabled}
							aria-label={text.open}
							className="absolute top-1 right-1 size-8"
						>
							<CalendarIcon />
						</Button>
					</PopoverTrigger>
				</div>
			</PopoverAnchor>
			<PopoverContent align="start" className="w-auto p-0">
				<Calendar
					selectedDate={selectedDate}
					onChange={handleCalendarSelect}
					language={language}
				/>
			</PopoverContent>
		</Popover>
	)
}

// Legacy component for backward compatibility
export function DatePickerDemo() {
	const [date, setDate] = React.useState<Date>()

	return <DatePicker date={date} onDateChange={setDate} placeholder="Pick a date" />
}
