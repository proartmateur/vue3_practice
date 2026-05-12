// @ts-ignore
import type { Meta, StoryObj } from '@storybook/vue3'
import Button from './Button.vue'



type ButtonArgs = {
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'link'
  size?: 'small' | 'medium' | 'large'
  class?: string
}

const meta: Meta<ButtonArgs> = {
    title: 'Components/UI/Button',
    component: Button,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'],
        },
        size: {
            control: 'select',
            options: ['small', 'medium', 'large'],
        },
        class: {
            control: 'text',
            default: ''
        }
    },
    args: {
        default: 'Button',
    },
    render: (args: unknown) => ({
        components: { Button },
        setup() {
            return { args }
        },
        template: '<Button v-bind="args">{{ args.default }}</Button>',
    }),
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    args: {
        variant: 'default',
    },
}