import {
	describe,
	expect,
	it,
	vi,
} from 'vitest'
import {
	render,
} from 'vitest-browser-react'

import {
	Button,
} from '../ui'

describe('Button', () => {
	it('should display text', () => {
		const screen = render(<Button>Text</Button>)
		expect(screen.getByRole('button')).toHaveTextContent('Text')
	})

	it('should display other text', () => {
		const screen = render(<Button>Press me</Button>)
		expect(screen.getByRole('button')).toHaveTextContent('Press me')
	})

	it('should call onClick when clicked', async() => {
		const handleClick = vi.fn()
		const {
			getByRole,
		} = render(<Button onClick={handleClick}>Click me</Button>)

		const button = getByRole('button')
		await button.click()

		expect(handleClick).toHaveBeenCalledOnce()
	})
})
