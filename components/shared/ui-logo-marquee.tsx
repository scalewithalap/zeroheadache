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
  speed?: number;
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
    gap = 48,
    pauseOnHover = true,
    scaleOnHover = false,
    renderItem,
    ariaLabel = "Partner logos",
    className,
    style,
  }) => {
    const renderLogoItem = (item: LogoItem, key: React.Key) => {
      if (renderItem) {
        return (
          <li
            className="flex-none leading-none mr-(--logoloop-gap)"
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
            "inline-flex items-center justify-center h-8 sm:h-9 [&>svg]:h-full [&>svg]:w-auto",
            scaleOnHover &&
              "transition-transform duration-300 ease-in-out group-hover/item:scale-110",
          )}
          aria-hidden={!item.href && !item.ariaLabel}
        >
          {item.node}
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className={cx(
            "h-8 sm:h-9 w-auto block object-contain select-none pointer-events-none",
            scaleOnHover &&
              "transition-transform duration-300 ease-in-out group-hover/item:scale-110",
          )}
          src={item.src}
          alt={item.alt ?? ""}
          title={item.title}
          width={item.width || 120}
          height={item.height || 36}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      );

      const itemAriaLabel = isNodeItem
        ? (item.ariaLabel ?? item.title)
        : (item.alt ?? item.title);

      const inner = item.href ? (
        <a
          className="inline-flex items-center no-underline rounded transition-opacity duration-200 hover:opacity-80 focus-visible:outline focus-visible:outline-current"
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
          className="flex-none leading-none mr-(--logoloop-gap)"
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
        }) as React.CSSProperties,
      [gap],
    );

    return (
      <div
        className={cx(
          "relative overflow-x-hidden w-full group select-none",
          className,
        )}
        style={{ ...cssVariables, ...style }}
        role="region"
        aria-label={ariaLabel}
      >
        <div
          className={cx(
            "flex flex-row w-max logo-marquee-track will-change-transform",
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
