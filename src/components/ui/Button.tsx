import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant =
  | "fire"
  | "water-outline-light"
  | "water-outline-dark"
  | "white-outline"
  | "ghost";

type Size = "sm" | "md" | "lg" | "xl";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
  pulse?: boolean;
}

interface AsButton extends CommonProps {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  "aria-label"?: string;
}

interface AsLink extends CommonProps {
  href: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  "aria-label"?: string;
}

type ButtonProps = AsButton | AsLink;

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fire-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[44px] whitespace-nowrap";

const variantStyles: Record<Variant, string> = {
  fire:
    "bg-fire-500 text-white shadow-fire-glow hover:bg-fire-600 hover:shadow-fire-glow-lg hover:scale-[1.02] active:scale-[0.99]",
  "water-outline-light":
    "border-2 border-water-600 text-water-600 bg-transparent hover:bg-water-600 hover:text-white",
  "water-outline-dark":
    "border-2 border-water-500 text-water-500 bg-transparent hover:bg-water-500 hover:text-white",
  "white-outline":
    "border-2 border-white/50 text-white bg-transparent hover:bg-white hover:text-ink",
  ghost: "text-ink hover:bg-warm",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-7 py-3.5 text-base md:text-lg",
  xl: "px-9 py-4 text-lg md:text-xl",
};

function isLink(props: ButtonProps): props is AsLink {
  return typeof (props as AsLink).href === "string";
}

export function Button(props: ButtonProps) {
  const {
    variant = "fire",
    size = "md",
    fullWidth,
    className,
    children,
    pulse,
    ...rest
  } = props;

  const classes = cn(
    base,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && "w-full",
    pulse && "animate-phone-pulse",
    className,
  );

  if (isLink(props)) {
    const { href, target, rel } = rest as AsLink;
    const external =
      href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (external) {
      return (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={(rest as AsLink)["aria-label"]}
          onClick={(rest as AsLink).onClick}
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        aria-label={(rest as AsLink)["aria-label"]}
        onClick={(rest as AsLink).onClick}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  const { type = "button", onClick, disabled } = rest as AsButton;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={(rest as AsButton)["aria-label"]}
      className={classes}
    >
      {children}
    </button>
  );
}
