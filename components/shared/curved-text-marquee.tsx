"use client";

import {
  useRef,
  useEffect,
  useState,
  useMemo,
  useId,
  FC,
  PointerEvent,
  Fragment,
} from "react";

interface CurvedLoopProps {
  marqueeText?: string;
  speed?: number;
  className?: string;
  curveAmount?: number;
  direction?: "left" | "right";
  interactive?: boolean;
  containerClassName?: string;
}

const CurvedLoop: FC<CurvedLoopProps> = ({
  marqueeText = "",
  speed = 2,
  className,
  curveAmount = 400,
  direction = "left",
  interactive = true,
  containerClassName = "bg-bg",
}) => {
  const text = useMemo(() => {
    const hasTrailing = /\s|\u00A0$/.test(marqueeText);
    return (
      (hasTrailing ? marqueeText.replace(/\s+$/, "") : marqueeText) + "\u00A0"
    );
  }, [marqueeText]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<SVGTextElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [spacing, setSpacing] = useState(0);
  const [offset, setOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const uid = useId();
  const pathId = `curve-${uid}`;

  // Observe visibility to run RAF loop only when visible in viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "200px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Dynamically calculate viewBox height and wavy path to prevent vertical clipping
  const absCurve = Math.abs(curveAmount);
  const isPositive = curveAmount >= 0;

  const startY = isPositive ? -30 + absCurve * 0.2 : 80 + absCurve * 0.65;
  const viewBoxHeight = isPositive
    ? startY + absCurve * 0.65 + 30
    : startY + absCurve * 0.2 + 30;

  const y0 = isPositive ? startY + absCurve * 0.15 : startY - absCurve * 0.15;
  const y1 = isPositive ? startY - absCurve * 0.2 : startY + absCurve * 0.2;
  const y2 = isPositive ? startY + absCurve * 0.65 : startY - absCurve * 0.65;
  const y3 = isPositive ? startY - absCurve * 0.1 : startY + absCurve * 0.1;

  const pathD = `M-100,${y0} C250,${y1} 850,${y2} 1640,${y3}`;

  const dragRef = useRef(false);
  const lastXRef = useRef(0);
  const dirRef = useRef<"left" | "right">(direction);
  const velRef = useRef(0);

  const textLength = spacing || 1;
  const totalText =
    spacing > 0
      ? Array(Math.ceil(1800 / textLength) + 2)
          .fill(text)
          .join("")
      : text;
  const ready = spacing > 0;

  useEffect(() => {
    const handleResize = () => {
      if (measureRef.current) {
        setSpacing(measureRef.current.getComputedTextLength());
      }
    };

    handleResize();

    // Re-measure after fonts are loaded to ensure correct size
    let timeoutId: NodeJS.Timeout;
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(handleResize);
      timeoutId = setTimeout(handleResize, 500);
    }

    const observer = new ResizeObserver(handleResize);
    if (measureRef.current) {
      observer.observe(measureRef.current);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [text, className]);

  useEffect(() => {
    if (!spacing) return;
    if (textPathRef.current) {
      const current = parseFloat(
        textPathRef.current.getAttribute("startOffset") || "0",
      );
      // If current is 0 (or default uninitialized), set it to -spacing
      if (current === 0) {
        const initial = -spacing;
        textPathRef.current.setAttribute("startOffset", initial + "px");
        setOffset(initial);
      } else {
        // Wrap the current offset to stay within [-spacing, 0]
        let next = current;
        while (next <= -spacing) next += spacing;
        while (next > 0) next -= spacing;
        textPathRef.current.setAttribute("startOffset", next + "px");
        setOffset(next);
      }
    }
  }, [spacing]);

  useEffect(() => {
    if (!spacing || !ready || !isInView) return;
    let frame = 0;
    const step = () => {
      if (!dragRef.current && textPathRef.current) {
        const isMobile =
          typeof window !== "undefined" && window.innerWidth < 1023;
        const effectiveSpeed = isMobile ? speed * 3 : speed;
        const delta =
          dirRef.current === "right" ? effectiveSpeed : -effectiveSpeed;
        const currentOffset = parseFloat(
          textPathRef.current.getAttribute("startOffset") || "0",
        );
        let newOffset = currentOffset + delta;
        const wrapPoint = spacing;
        if (newOffset <= -wrapPoint) newOffset += wrapPoint;
        if (newOffset > 0) newOffset -= wrapPoint;
        textPathRef.current.setAttribute("startOffset", newOffset + "px");
        setOffset(newOffset);
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [spacing, speed, ready, isInView]);

  const onPointerDown = (e: PointerEvent) => {
    if (!interactive) return;
    dragRef.current = true;
    setIsDragging(true);
    lastXRef.current = e.clientX;
    velRef.current = 0;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!interactive || !dragRef.current || !textPathRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    velRef.current = dx;
    const currentOffset = parseFloat(
      textPathRef.current.getAttribute("startOffset") || "0",
    );
    let newOffset = currentOffset + dx;
    const wrapPoint = spacing;
    if (newOffset <= -wrapPoint) newOffset += wrapPoint;
    if (newOffset > 0) newOffset -= wrapPoint;
    textPathRef.current.setAttribute("startOffset", newOffset + "px");
    setOffset(newOffset);
  };

  const endDrag = () => {
    if (!interactive) return;
    dragRef.current = false;
    setIsDragging(false);
    dirRef.current = velRef.current > 0 ? "right" : "left";
  };

  const cursorStyle = interactive ? (isDragging ? "grabbing" : "grab") : "auto";

  return (
    <div
      ref={containerRef}
      className={`flex items-center justify-center w-full overflow-hidden ${containerClassName}`}
      style={{ visibility: ready ? "visible" : "hidden", cursor: cursorStyle }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
    >
      <svg
        className="w-full overflow-hidden block text-[6.5rem] md:text-[4.5rem] font-bold uppercase leading-none"
        style={{ aspectRatio: `1440 / ${viewBoxHeight}` }}
        viewBox={`0 0 1440 ${viewBoxHeight}`}
      >
        <text
          ref={measureRef}
          className={className}
          xmlSpace="preserve"
          style={{ visibility: "hidden", opacity: 0, pointerEvents: "none" }}
        >
          {text}
        </text>
        <defs>
          <path
            ref={pathRef}
            id={pathId}
            d={pathD}
            fill="none"
            stroke="transparent"
          />
        </defs>
        {ready && (
          <text
            xmlSpace="preserve"
            className={`fill-current ${className ?? ""}`}
          >
            <textPath
              ref={textPathRef}
              href={`#${pathId}`}
              startOffset={offset + "px"}
              xmlSpace="preserve"
            >
              {totalText.split("✦").map((segment, idx, arr) => (
                <Fragment key={idx}>
                  {segment}
                  {idx < arr.length - 1 && (
                    <tspan className="fill-accent text-accent font-sans">
                      ✦
                    </tspan>
                  )}
                </Fragment>
              ))}
            </textPath>
          </text>
        )}
      </svg>
    </div>
  );
};

export default CurvedLoop;
