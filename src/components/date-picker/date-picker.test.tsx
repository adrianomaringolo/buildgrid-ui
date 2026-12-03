import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import { DatePicker, DatePickerDemo } from './date-picker'

const input = () => screen.getByRole('textbox')
const trigger = () => screen.getByRole('button', { name: /open calendar|abrir calendário/i })

function Controlled({
	onChange,
	...props
}: React.ComponentProps<typeof DatePicker> & { onChange?: (date?: Date) => void }) {
	const [date, setDate] = React.useState(props.date)
	return (
		<DatePicker
			{...props}
			date={date}
			onDateChange={(next) => {
				setDate(next)
				onChange?.(next)
			}}
		/>
	)
}

describe('DatePicker', () => {
	describe('Rendering', () => {
		it('shows the locale format as default placeholder', () => {
			const { rerender } = render(<DatePicker />)
			expect(input()).toHaveAttribute('placeholder', 'MM/DD/YYYY')

			rerender(<DatePicker language="ptBR" />)
			expect(input()).toHaveAttribute('placeholder', 'DD/MM/AAAA')
		})

		it('accepts a custom placeholder', () => {
			render(<DatePicker placeholder="Select your birthday" />)
			expect(input()).toHaveAttribute('placeholder', 'Select your birthday')
		})

		it('formats the date according to the language', () => {
			const date = new Date(2024, 0, 15)
			const { rerender } = render(<DatePicker date={date} />)
			expect(input()).toHaveValue('01/15/2024')

			rerender(<DatePicker date={date} language="ptBR" />)
			expect(input()).toHaveValue('15/01/2024')
		})

		it('forwards className, id, name and aria-label', () => {
			const { container } = render(
				<DatePicker className="custom-class" id="due" name="due" aria-label="Due" />,
			)
			expect(container.firstChild).toHaveClass('custom-class')
			expect(screen.getByRole('textbox', { name: 'Due' })).toHaveAttribute('id', 'due')
			expect(input()).toHaveAttribute('name', 'due')
		})

		it('disables input and trigger', () => {
			render(<DatePicker disabled />)
			expect(input()).toBeDisabled()
			expect(trigger()).toBeDisabled()
		})

		it('renders an invalid Date prop as empty', () => {
			render(<DatePicker date={new Date('nope')} />)
			expect(input()).toHaveValue('')
		})
	})

	describe('Typing', () => {
		it('emits the date once it is complete', async () => {
			const user = userEvent.setup()
			const onChange = vi.fn()
			render(<Controlled onChange={onChange} />)

			await user.type(input(), '3/7/2024')

			expect(onChange).toHaveBeenCalledOnce()
			expect(onChange).toHaveBeenCalledWith(new Date(2024, 2, 7))
			expect(input()).toHaveValue('3/7/2024')

			await user.tab()
			expect(input()).toHaveValue('03/07/2024')
		})

		it('parses day first in ptBR, also without separators', async () => {
			const user = userEvent.setup()
			const onChange = vi.fn()
			render(<Controlled language="ptBR" onChange={onChange} />)

			await user.type(input(), '07032024{Enter}')

			expect(onChange).toHaveBeenCalledWith(new Date(2024, 2, 7))
			expect(input()).toHaveValue('07/03/2024')
		})

		it.each(['02/30/2024', '13/01/2024', '01/01/24', 'abc'])(
			'flags %s as invalid and clears the selection',
			async (value) => {
				const user = userEvent.setup()
				const onChange = vi.fn()
				render(<Controlled date={new Date(2024, 0, 15)} onChange={onChange} />)

				await user.clear(input())
				await user.type(input(), value)
				await user.tab()

				expect(onChange).toHaveBeenLastCalledWith(undefined)
				expect(input()).toHaveAttribute('aria-invalid', 'true')
				expect(input()).toHaveValue(value)
			},
		)

		it('clears the date when emptied', async () => {
			const user = userEvent.setup()
			const onChange = vi.fn()
			render(<Controlled date={new Date(2024, 0, 15)} onChange={onChange} />)

			await user.clear(input())
			await user.tab()

			expect(onChange).toHaveBeenCalledWith(undefined)
			expect(input()).not.toHaveAttribute('aria-invalid')
		})

		it('does not emit when focus leaves an unchanged input', async () => {
			const user = userEvent.setup()
			const onChange = vi.fn()
			render(<Controlled date={new Date(2024, 0, 15)} onChange={onChange} />)

			await user.click(input())
			await user.tab()

			expect(onChange).not.toHaveBeenCalled()
		})
	})

	describe('Calendar', () => {
		it('opens from the trigger and with ArrowDown', async () => {
			const user = userEvent.setup()
			render(<DatePicker />)

			await user.click(trigger())
			expect(screen.getByRole('application')).toBeInTheDocument()

			await user.keyboard('{Escape}')
			expect(screen.queryByRole('application')).not.toBeInTheDocument()

			await user.type(input(), '{ArrowDown}')
			expect(screen.getByRole('application')).toBeInTheDocument()
		})

		it('opens on the typed month', async () => {
			const user = userEvent.setup()
			render(<DatePicker />)

			await user.type(input(), '03/07/1990')
			await user.click(trigger())

			expect(screen.getByText('March 1990')).toBeInTheDocument()
		})

		it('fills the input and closes on selection', async () => {
			const user = userEvent.setup()
			const onChange = vi.fn()
			render(<Controlled date={new Date(2024, 0, 10)} onChange={onChange} />)

			await user.click(trigger())
			await user.click(screen.getByRole('button', { name: 'January 15th 2024' }))

			expect(onChange).toHaveBeenCalledWith(new Date(2024, 0, 15))
			expect(input()).toHaveValue('01/15/2024')
			expect(screen.queryByRole('application')).not.toBeInTheDocument()
		})
	})

	describe('Controlled Component', () => {
		it('follows the date prop', () => {
			const { rerender } = render(<DatePicker date={new Date(2024, 0, 15)} />)

			rerender(<DatePicker date={new Date(2024, 1, 20)} />)
			expect(input()).toHaveValue('02/20/2024')

			rerender(<DatePicker date={undefined} />)
			expect(input()).toHaveValue('')
		})
	})

	describe('DatePickerDemo (Legacy)', () => {
		it('renders demo component', () => {
			render(<DatePickerDemo />)
			expect(input()).toHaveAttribute('placeholder', 'Pick a date')
		})
	})
})
