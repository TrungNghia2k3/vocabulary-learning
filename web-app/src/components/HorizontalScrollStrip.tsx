import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';

interface HorizontalScrollStripProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Optional prefix element (like "Chủ đề:") kept pinned on the left */
  prefix?: ReactNode;
  /** Allow toggling between 1-row horizontal scroll and multi-row wrap */
  allowExpand?: boolean;
  /** Default expanded state on desktop if desired */
  defaultExpanded?: boolean;
}

/**
 * Accessible horizontal chip strip that works effortlessly on both Desktop (mouse arrows,
 * mouse-wheel horizontal scroll, click-drag swipe, and 1-click expand-all toggle)
 * and Mobile/iPhone (smooth native touch swipe).
 */
export function HorizontalScrollStrip({
  children,
  className = '',
  innerClassName = '',
  prefix,
  allowExpand = true,
  defaultExpanded = false,
}: HorizontalScrollStripProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{ active: boolean; startX: number; startLeft: number; moved: boolean }>({
    active: false,
    startX: 0,
    startLeft: 0,
    moved: false,
  });

  const [expanded, setExpanded] = useState(defaultExpanded);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const updateScrollEdges = useCallback(() => {
    const el = scrollRef.current;
    if (!el || expanded) {
      setCanLeft(false);
      setCanRight(false);
      return;
    }
    const left = el.scrollLeft > 4;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setCanLeft(left);
    setCanRight(right);
  }, [expanded]);

  useEffect(() => {
    updateScrollEdges();
    const el = scrollRef.current;
    if (!el) return;

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateScrollEdges) : null;
    ro?.observe(el);
    window.addEventListener('resize', updateScrollEdges);
    const t = window.setTimeout(updateScrollEdges, 80);

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateScrollEdges);
      window.clearTimeout(t);
    };
  }, [updateScrollEdges, children, expanded]);

  // Native non-passive wheel listener so vertical mouse wheel smoothly scrolls horizontally when overflowing
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || expanded) return;
    const onWheel = (e: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth + 2) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [expanded]);

  const scrollByStep = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(220, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (expanded || e.button !== 0) return;
    const el = scrollRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    if (!st.active) return;
    const el = scrollRef.current;
    if (!el) return;
    const dx = e.clientX - st.startX;
    if (Math.abs(dx) > 5) {
      st.moved = true;
    }
    if (st.moved) {
      el.scrollLeft = st.startLeft - dx;
    }
  };

  const endDrag = () => {
    dragStateRef.current.active = false;
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragStateRef.current.moved = false;
    }
  };

  const hasOverflow = canLeft || canRight;

  return (
    <div className={`relative flex items-center gap-1.5 ${className}`}>
      {prefix && <div className="shrink-0">{prefix}</div>}

      {!expanded && canLeft && (
        <button
          type="button"
          onClick={() => scrollByStep(-1)}
          aria-label="Cuộn sang trái"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-xs transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      )}

      <div
        ref={scrollRef}
        onScroll={updateScrollEdges}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onClickCapture={handleClickCapture}
        className={
          expanded
            ? `flex flex-1 flex-wrap items-center gap-1.5 ${innerClassName}`
            : `no-scrollbar flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto scroll-smooth select-none ${
                hasOverflow ? 'cursor-grab active:cursor-grabbing' : ''
              } ${innerClassName}`
        }
      >
        {children}
      </div>

      {!expanded && canRight && (
        <button
          type="button"
          onClick={() => scrollByStep(1)}
          aria-label="Cuộn sang phải"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-xs transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      )}

      {allowExpand && (hasOverflow || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          title={expanded ? 'Thu gọn về 1 hàng' : 'Hiện tất cả chủ đề'}
          className="inline-flex h-7 shrink-0 items-center gap-0.5 rounded-full border border-slate-200 bg-white px-2 text-[11px] font-bold text-slate-600 shadow-xs transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white"
        >
          {expanded ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Thu gọn</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Tất cả</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
