import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as HelloWorld } from './HelloWorld.vue'

export const helloWorldVariants = cva(
    'text-xl dark:text-sm',
    {
        variants: {
            variant: {
                default: 'text-primary dark:text-primary-50',
            },

        },
        defaultVariants: {
            variant: 'default',

        }
    }
)

export type HellloWorldVariants = VariantProps<typeof helloWorldVariants>