import React, { memo, useMemo } from "react";

export type LogoNodeItem = {
  node: React.ReactNode;
  href?: string;
  title?: string;
  ariaLabel?: string;
};

export type LogoImageItem = {
  src: string;
  alt?: string;
  href?: string;
  title?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  ariaLabel?: string;
};

export type LogoItem = LogoNodeItem | LogoImageItem;

export interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number; // Duration in seconds or scroll speed factor
  duration?: number | string; // Explicit duration (e.g. 45 or "45s")
  direction?: "left" | "right" | "up" | "down";
  width?: number | string;
  gap?: number;
  pauseOnHover?: boolean;
  hoverSpeed?: number;
  scaleOnHover?: boolean;
  renderItem?: (item: LogoItem, key: React.Key) => React.ReactNode;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

const cx = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(" ");

export const LogoLoop = memo<LogoLoopProps>(
  ({
    logos,
    speed = 45,
    duration,
    direction = "left",
    gap = 48,
    pauseOnHover = true,
    scaleOnHover = true,
    renderItem,
    ariaLabel = "Partner logos",
    className,
    style,
  }) => {
    // Determine the animation duration (seconds)
    const animationDuration = useMemo(() => {
      if (duration) {
        return typeof duration === "number" ? `${duration}s` : duration;
      }
      if (typeof speed === "number") {
        return `${speed}s`;
      }
      return "45s";
    }, [speed, duration]);

    const renderLogoItem = (item: LogoItem, key: React.Key) => {
      if (renderItem) {
        return (
          <li
            className="flex-none leading-none flex items-center justify-center mr-(--logoloop-gap) group/item"
            key={key}
            role="listitem"
          >
            {renderItem(item, key)}
          </li>
        );
      }

      const isNodeItem = "node" in item;

      const content = isNodeItem ? (
        <span
          className={cx(
            "inline-flex items-center justify-center h-7 sm:h-8 md:h-9 max-h-9 [&>svg]:h-full [&>svg]:w-auto [&>svg]:max-h-9 transition-transform duration-300 ease-out",
            scaleOnHover && "group-hover/item:scale-105",
          )}
          aria-hidden={!item.href && !item.ariaLabel}
        >
          {item.node}
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className={cx(
            "h-7 sm:h-8 md:h-9 w-auto max-w-35 block object-contain select-none pointer-events-none transition-transform duration-300 ease-out",
            scaleOnHover && "group-hover/item:scale-105",
          )}
          src={item.src}
          alt={item.alt ?? ""}
          title={item.title}
          width={item.width || 120}
          height={item.height || 36}
          loading="eager"
          decoding="async"
          draggable={false}
        />
      );

      const itemAriaLabel = isNodeItem
        ? (item.ariaLabel ?? item.title)
        : (item.alt ?? item.title);

      const inner = item.href ? (
        <a
          className="inline-flex items-center no-underline rounded transition-all duration-200 hover:opacity-80 focus-visible:outline focus-visible:outline-current"
          href={item.href}
          aria-label={itemAriaLabel || "logo link"}
          target="_blank"
          rel="noreferrer noopener"
        >
          {content}
        </a>
      ) : (
        content
      );

      return (
        <li
          className="flex-none leading-none flex items-center justify-center mr-(--logoloop-gap) group/item"
          key={key}
          role="listitem"
        >
          {inner}
        </li>
      );
    };

    const cssVariables = useMemo(
      () =>
        ({
          "--logoloop-gap": `${gap}px`,
          "--logoloop-duration": animationDuration,
        }) as React.CSSProperties,
      [gap, animationDuration],
    );

    return (
      <div
        className={cx(
          "relative overflow-hidden w-full group select-none contain-paint",
          className,
        )}
        style={{ ...cssVariables, ...style }}
        role="region"
        aria-label={ariaLabel}
      >
        <div
          className={cx(
            "flex flex-row w-max logo-marquee-track will-change-transform",
            direction === "right" && "direction-right",
            pauseOnHover && "hover:[animation-play-state:paused]",
          )}
        >
          <ul className="flex items-center" role="list">
            {logos.map((item, idx) => renderLogoItem(item, `c1-${idx}`))}
          </ul>
          <ul className="flex items-center" role="list" aria-hidden="true">
            {logos.map((item, idx) => renderLogoItem(item, `c2-${idx}`))}
          </ul>
        </div>
      </div>
    );
  },
);

LogoLoop.displayName = "LogoLoop";

export default LogoLoop;
