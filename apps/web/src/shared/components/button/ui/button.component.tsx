import {
	memo,
} from 'react'

import type {
	IButtonProps,
} from '../interfaces/button.interface.ts'

export const Button = memo((props: IButtonProps) => {
	const {
		children,
		...other
	} = props

	return (
		<button {...other}>{children}</button>
	)
})

Button.displayName = 'Button'
