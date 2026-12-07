import { type Meta, type StoryObj } from '@storybook/nextjs-vite'

import { Button } from '~/shared/ui/primitives/button'

export default {
  title: 'UI/Button',
  component: Button,
  args: {
    children: 'Click me',
  },
} satisfies Meta<typeof Button>

type Story = StoryObj<typeof Button>

export const Default: Story = {}
