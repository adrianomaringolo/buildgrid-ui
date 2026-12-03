import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock scrollIntoView since it's not available in jsdom
Element.prototype.scrollIntoView = vi.fn()

// Mock ResizeObserver since it's not available in jsdom.
// Must be a real class: vi.fn() implementations are not constructible.
global.ResizeObserver = class ResizeObserver {
	observe = vi.fn()
	unobserve = vi.fn()
	disconnect = vi.fn()
} as unknown as typeof ResizeObserver

// Mock Image constructor to simulate successful image loading.
// Radix's Avatar reads `event.currentTarget` and derives its status from
// `complete`/`naturalWidth`, so mirror a real load: pending first, then done.
global.Image = class Image {
	src = ''
	complete = false
	naturalWidth = 0
	naturalHeight = 0
	addEventListener = vi.fn((event: string, callback: (event: unknown) => void) => {
		if (event === 'load') {
			// Simulate successful image load
			setTimeout(() => {
				this.complete = true
				this.naturalWidth = 1
				this.naturalHeight = 1
				callback({ currentTarget: this, target: this })
			}, 0)
		}
	})
	removeEventListener = vi.fn()
} as unknown as typeof Image

// Mock hasPointerCapture for Radix UI Select compatibility
Element.prototype.hasPointerCapture = vi.fn(() => false)
Element.prototype.setPointerCapture = vi.fn()
Element.prototype.releasePointerCapture = vi.fn()
