# DatePicker

A flexible and accessible date picker component built with React, combining a text input with a calendar popover. Dates can be typed (`MM/DD/YYYY`, or `DD/MM/YYYY` in `ptBR`) or picked, with month and year views.

## Features

- **Accessible**: Full keyboard navigation and ARIA attributes
- **Customizable**: Multiple button variants and custom styling support
- **Internationalization**: Support for multiple languages (English and Portuguese)
- **Controlled/Uncontrolled**: Works as both controlled and uncontrolled component
- **Responsive**: Adapts to different screen sizes
- **Type-safe**: Full TypeScript support

## Installation

```bash
npm install @buildgrid/ui
```

## Usage

### Basic Usage

```tsx
import { DatePicker } from '@buildgrid/ui'

function MyComponent() {
  const [date, setDate] = useState<Date | undefined>()

  return (
    <DatePicker 
      date={date} 
      onDateChange={setDate}
      placeholder="Pick a date"
    />
  )
}
```

### With Custom Placeholder

```tsx
<DatePicker 
  date={date} 
  onDateChange={setDate}
  placeholder="Select your birthday"
/>
```

### Disabled State

```tsx
<DatePicker 
  date={date} 
  onDateChange={setDate}
  disabled
/>
```

### Different Button Variants

```tsx
<DatePicker 
  date={date} 
  onDateChange={setDate}
  buttonVariant="default"
/>

<DatePicker 
  date={date} 
  onDateChange={setDate}
  buttonVariant="ghost"
/>
```

### Portuguese Language

```tsx
<DatePicker 
  date={date} 
  onDateChange={setDate}
  language="ptBR"
  placeholder="Escolha uma data"
/>
```

### Custom Width

```tsx
<DatePicker 
  date={date} 
  onDateChange={setDate}
  className="w-[400px]"
/>
```

### Form Example

```tsx
function EventForm() {
  const [startDate, setStartDate] = useState<Date | undefined>()
  const [endDate, setEndDate] = useState<Date | undefined>()

  return (
    <form>
      <div>
        <label>Event Start Date</label>
        <DatePicker
          date={startDate}
          onDateChange={setStartDate}
          placeholder="Select start date"
        />
      </div>
      <div>
        <label>Event End Date</label>
        <DatePicker
          date={endDate}
          onDateChange={setEndDate}
          placeholder="Select end date"
        />
      </div>
    </form>
  )
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `date` | `Date \| undefined` | `undefined` | The selected date |
| `onDateChange` | `(date: Date \| undefined) => void` | `undefined` | Callback when date changes |
| `placeholder` | `string` | `'MM/DD/YYYY'` / `'DD/MM/AAAA'` | Input placeholder |
| `disabled` | `boolean` | `false` | Whether the date picker is disabled |
| `className` | `string` | `undefined` | Additional CSS classes for the wrapper |
| `language` | `'enUS' \| 'ptBR'` | `'enUS'` | Language for date formatting |
| `buttonVariant` | `'default' \| 'outline' \| 'ghost' \| 'link' \| 'destructive' \| 'secondary'` | `'outline'` | Calendar button style variant |
| `id`, `name`, `aria-label` | `string` | `undefined` | Forwarded to the input |

## Accessibility

The DatePicker component follows WAI-ARIA best practices:

- Proper ARIA attributes for button and popover
- Keyboard navigation support (Tab, Enter, Space)
- Screen reader friendly labels
- Focus management

### Keyboard Shortcuts

- `Tab`: Move between the input, the calendar button and the calendar
- `Enter`: Confirm the typed date
- `Arrow Down`: Open the calendar from the input
- `Escape`: Close the popover

## Styling

The component uses Tailwind CSS classes and can be customized using the `className` prop:

```tsx
<DatePicker 
  date={date} 
  onDateChange={setDate}
  className="w-full max-w-md"
/>
```

## Examples

See the [Storybook documentation](https://buildgrid-ui.vercel.app/storybook) for interactive examples.

## Related Components

- [Calendar](../calendar) - The underlying calendar component
- [Popover](../popover) - The popover container
- [Input](../input) - The text field
- [Button](../button) - The calendar button

## License

MIT
