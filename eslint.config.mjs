import js from '@eslint/js'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import prettier from 'eslint-config-prettier'
import a11yPlugin from 'eslint-plugin-jsx-a11y'
import reactPlugin from 'eslint-plugin-react'
import hooksPlugin from 'eslint-plugin-react-hooks'
import storybook from 'eslint-plugin-storybook'
import testingLibrary from 'eslint-plugin-testing-library'

/** Demote a preset's rules to warnings, keeping their options. */
const asWarnings = (rules) =>
	Object.fromEntries(Object.keys(rules).map((rule) => [rule, 'warn']))

export default [
	{
		ignores: [
			'dist/**',
			'coverage/**',
			'storybook-static/**',
			'website/**',
			'scripts/**',
		],
	},
	{ ...js.configs.recommended, files: ['**/*.{js,mjs,ts,tsx}'] },
	{
		files: ['**/*.{ts,tsx}'],
		languageOptions: {
			parser: tsParser,
			parserOptions: {
				ecmaFeatures: { jsx: true },
				sourceType: 'module',
			},
		},
		plugins: {
			'@typescript-eslint': tsPlugin,
			react: reactPlugin,
			'react-hooks': hooksPlugin,
			'jsx-a11y': a11yPlugin,
		},
		// Pinned rather than 'detect': eslint-plugin-react's version detection is
		// incompatible with the ESLint 10 rule context API.
		settings: { react: { version: '19.2' } },
		rules: {
			...tsPlugin.configs.recommended.rules,
			...reactPlugin.configs.flat.recommended.rules,
			...hooksPlugin.configs['recommended-latest'].rules,
			...asWarnings(a11yPlugin.flatConfigs.recommended.rules),

			// TypeScript already resolves identifiers and globals
			'no-undef': 'off',
			// The library compiles with the react-jsx runtime and ships its own types
			'react/react-in-jsx-scope': 'off',
			'react/prop-types': 'off',
			// cmdk keys its own styling off this attribute
			'react/no-unknown-property': ['error', { ignore: ['cmdk-input-wrapper'] }],

			// Pre-existing debt across the library: reported, but not build-breaking
			// until cleaned up. Correctness rules above stay at "error".
			'@typescript-eslint/no-explicit-any': 'warn',
			'@typescript-eslint/no-unused-vars': 'warn',
			'react/no-unescaped-entities': 'warn',
			// react-hooks v7 flags prop->state syncing and external-store effects.
			// Seven call sites need a real refactor (useSyncExternalStore / derived
			// state), so surface them without breaking the build.
			'react-hooks/set-state-in-effect': 'warn',
		},
	},
	...storybook.configs['flat/recommended'],
	{
		files: ['**/*.test.{ts,tsx}'],
		...testingLibrary.configs['flat/react'],
		rules: {
			...asWarnings(testingLibrary.configs['flat/react'].rules),
			// Off, not warn: this rule's autofix hoists assertions out of the
			// waitFor callback while leaving their `const` declarations inside,
			// which breaks the suite on `lint:fix`.
			'testing-library/no-wait-for-multiple-assertions': 'off',
		},
	},
	prettier,
]
