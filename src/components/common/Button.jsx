import { Link } from "react-router-dom";
import { cn } from "../../utils/cn.js";

const variants = {
  primary:
    "bg-orange-600 text-white shadow-sm shadow-orange-900/20 hover:bg-orange-700",
  secondary: "bg-amber-100 text-orange-800 hover:bg-amber-200",
  outline:
    "border border-orange-600 bg-white text-orange-700 hover:bg-orange-50",
  dark: "bg-stone-950 text-white hover:bg-stone-800",
  ghost: "text-stone-700 hover:bg-orange-100 hover:text-orange-800",
};

const sizes = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-11 px-5 text-sm sm:text-base",
  lg: "min-h-12 px-6 text-base",
};

function Button({
  children,
  className,
  href,
  to,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}) {
  const classes = cn(
    "focus-ring inline-flex items-center justify-center gap-2 rounded-full font-semibold transition",
    variants[variant],
    sizes[size],
    className,
  );

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}

export default Button;
