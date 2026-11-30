import type {
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
} from "react";
import "./Card.css";
import { CheckIcon } from "../icons";

export interface CardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Optional card title displayed centered below the icon */
  title?: ReactNode;
  /** Optional subtitle or short description below the title */
  subtitle?: ReactNode;
  /** Optional icon rendered centered above the title */
  icon?: ReactNode;
  /** Marks the card as selected (adds the `select` class) */
  selected?: boolean;
  /** Custom card content */
  children?: ReactNode;
}

/**
 * Centered smooth white-and-blue card component matching the RepairWidget style.
 */
export function Card({
  title,
  subtitle,
  icon,
  selected = false,
  className = "",
  children,
  onClick,
  onKeyDown,
  tabIndex,
  role,
  ...rest
}: CardProps) {
  const isSelected = selected || /\bselect(ed)?\b/.test(className);

  const classes = [
    "repair-card relative flex min-h-[136px] sm:min-h-[148px] flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-white px-5 py-6 text-center shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
    onClick ? "cursor-pointer" : "",
    selected ? "select" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (
      !event.defaultPrevented &&
      onClick &&
      (event.key === "Enter" || event.key === " ")
    ) {
      event.preventDefault();
      onClick(event as unknown as MouseEvent<HTMLDivElement>);
    }
  };

  return (
    <div
      className={classes}
      onClick={onClick}
      onKeyDown={onClick || onKeyDown ? handleKeyDown : undefined}
      role={role ?? (onClick ? "button" : undefined)}
      tabIndex={tabIndex ?? (onClick ? 0 : undefined)}
      aria-pressed={onClick ? isSelected : undefined}
      {...rest}
    >
      <span
        className="repair-card-check pointer-events-none absolute top-3 right-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm shadow-blue-600/30"
        aria-hidden="true"
      >
        <CheckIcon size={12} />
      </span>

      {(icon || title || subtitle) && (
        <div className="flex flex-col items-center justify-center gap-3">
          {icon && (
            <div className="inline-flex items-center justify-center text-blue-600">
              {icon}
            </div>
          )}
          {title && (
            <h3 className="m-0 text-[15px] font-semibold leading-snug text-slate-900">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="m-0 text-xs leading-relaxed text-slate-500">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {children && <div className="mt-3 w-full">{children}</div>}
    </div>
  );
}

export default Card;
