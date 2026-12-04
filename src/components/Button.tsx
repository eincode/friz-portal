import type { ButtonHTMLAttributes } from "react";
import { cn } from "../utils/cn";

export function Button(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "bg-primary disabled:cursor-not-allowed disabled:bg-primary/80 uppercase py-2 px-5 cursor-pointer rounded-md shadow-md font-heading font-semibold hover:bg-primary-hover active:bg-primary-press transition-all",
        props.className,
      )}
    >
      {props.children}
    </button>
  );
}
