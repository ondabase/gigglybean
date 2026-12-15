import type { VariantProps } from "class-variance-authority"
import type { ComponentProps, ReactNode } from "react"

import { cn } from "cn"
import { cva } from "class-variance-authority"
import { Pressable } from "react-native"

import { TextClassContext } from "@/components/ui/text"

const buttonVariants = cva(
  "flex-row items-center justify-center border border-transparent rounded-xl shrink-0",
  {
    variants: {
      variant: {
        default: "bg-neutral-900 active:opacity-85",
      },
      size: {
        default: "min-h-12 px-4 py-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

const buttonTextVariants = cva(
  "font-medium",
  {
    variants: {
      variant: {
        default: "text-white",
      },
      size: {
        default: "text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

type ButtonProps = Omit<ComponentProps<typeof Pressable>, "children" | "style">
  & VariantProps<typeof buttonVariants>
  & {
    disabled?: boolean
    children?: ReactNode
  }

function Button({
  size,
  variant,
  disabled = false,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <TextClassContext value={buttonTextVariants({ size, variant })}>
      <Pressable
        role="button"
        disabled={disabled}
        aria-disabled={disabled}
        className={cn(buttonVariants({ size, variant }), className)}
        {...props}
      >
        {children}
      </Pressable>
    </TextClassContext>
  )
}

export { Button }
