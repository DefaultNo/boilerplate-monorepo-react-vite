import type {
	Meta, StoryObj,
} from '@storybook/react-vite'
import {
	expect,
} from 'storybook/test'

import {
	Button,
} from './button.component'

const meta = {
	title:      'Components/Button',
	component:  Button,
	parameters: {
		layout: 'centered',
	},
	tags:     ['autodocs'],
	argTypes: {
		children: {
			control:     'text',
			description: 'Button content',
		},
	},
	args: {
		children: 'Button',
	},
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const CustomText: Story = {
	args: {
		children: 'Custom name',
	},
}

export const OnClick: Story = {
	play: async({
		canvas, userEvent,
	}) => {
		const button = canvas.getByRole('button')
		await userEvent.click(button)
		await expect(canvas.getByRole('button')).toBeInTheDocument()
	},
}
