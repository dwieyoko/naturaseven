import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const badgeVariants = cva(
  "group/badge inline-flex h-7 w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-[10px] border border-transparent px-3.5 py-1 text-xs font-semibold tracking-wide whitespace-nowrap transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&>svg]:pointer-events-none [&>svg]:size-3.5!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-2xs",
        secondary:
          "bg-white/70 text-foreground border-white/85 backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]",
        mint: "bg-white/72 text-primary border-white/85 backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_10px_-4px_rgba(7,16,32,0.1)]",
        blush:
          "bg-white/72 text-primary border-white/85 backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]",
        surface:
          "bg-white/85 text-primary border-white/95 backdrop-blur-md shadow-2xs",
        glass:
          "border-white/25 bg-white/10 text-surface backdrop-blur-md",
        "glass-gold":
          "border-gold/40 bg-gold/12 text-gold backdrop-blur-md",
        destructive: "bg-destructive/10 text-destructive",
        outline: "border-border text-foreground bg-transparent backdrop-blur-xs",
        ghost: "hover:bg-secondary hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
