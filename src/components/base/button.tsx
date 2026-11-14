import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/shared/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2 cursor-pointer text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5ddb6] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-transparent text-[#d8e5dc] enabled:hover:bg-surface-hover enabled:hover:text-white",
        hit: "border-[#70b987] bg-[#3c8b5d] text-white enabled:hover:bg-[#4a9d6b] active:bg-[#32764e]",
        stand: "border-[#d8e5dc] bg-[#d8e5dc] text-[#123524] enabled:hover:bg-[#f4f1e8] active:bg-[#c3d5c9]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Button({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp data-slot="button" data-variant={variant} className={cn(buttonVariants({ variant, className }))} {...props} />
  );
}

export { Button };
