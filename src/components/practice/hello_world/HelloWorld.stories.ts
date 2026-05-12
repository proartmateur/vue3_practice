// @ts-ignore
import type { Meta, StoryObj } from '@storybook/vue3'
import HelloWorld from './HelloWorld.vue'
import {fn} from "storybook/test";



type HelloWorldArgs = {
    variant?: 'default',
    text?: string
}

const meta: Meta<HelloWorldArgs> = {
    title: 'Components/practice/HelloWorld',
    component: HelloWorld,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['default']
        },
        text: {
            control: 'text',
            default: 'Hello Wolrd!!!'
        }
    },
    args: {
        text: 'Hello W',
        onClick: fn()
    },
    render: (args: unknown) => ({
        components: { HelloWorld },
        setup() {
            return { args }
        },
        template: '<HelloWorld v-bind="args">{{ args.text }}</HelloWorld>',
    }),
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    args: {
        variant: 'default',
    },
}