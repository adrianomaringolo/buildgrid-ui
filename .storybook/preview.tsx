import type { Preview, Decorator } from '@storybook/react-vite'
import React, { useEffect } from 'react'
import '../src/styles/tailwind.css'

// A real component, so the effect sits inside a component body
const ThemeWrapper = ({
	theme,
	children,
}: {
	theme: string
	children: React.ReactNode
}) => {
	useEffect(() => {
		document.documentElement.classList.toggle('dark', theme === 'dark')
	}, [theme])

	return (
		<div className="bg-background text-foreground min-h-screen">{children}</div>
	)
}

const withTheme: Decorator = (Story, context) => (
	<ThemeWrapper theme={context.globals.theme ?? 'light'}>
		<Story />
	</ThemeWrapper>
)

const preview: Preview = {
	globalTypes: {
		theme: {
			description: 'Color theme',
			defaultValue: 'light',
			toolbar: {
				title: 'Theme',
				icon: 'circlehollow',
				items: [
					{ value: 'light', title: 'Light', icon: 'sun' },
					{ value: 'dark', title: 'Dark', icon: 'moon' },
				],
				dynamicTitle: true,
			},
		},
	},
	decorators: [withTheme],
	parameters: {
		backgrounds: { disable: true },
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
	},
}

export default preview
