import { RefObject, useEffect, useRef, useState } from 'react';

interface UseInfiniteScrollOptions {
  threshold?: number;
  triggerAreaRef: RefObject<HTMLElement | null>;
  initialPage?: number;
  inititalFetching?: boolean;
  inititalMore?: boolean;
}

export function useInfiniteScroll(
  {
    threshold = 100, initialPage = 1, triggerAreaRef,
    inititalFetching = true, inititalMore = true,
  }: UseInfiniteScrollOptions) {
  const [page, setPage] = useState(initialPage);
  const [isFetching, setIsFetching] = useState(inititalFetching);
  const [hasMore, setHasMore] = useState(inititalMore);

  const hasMoreRef = useRef(hasMore);
  const fetchingRef = useRef(isFetching);

  useEffect(() => {
    hasMoreRef.current = hasMore;
    fetchingRef.current = isFetching;
  }, [hasMore, isFetching]);

  useEffect(() => {
    const handleScroll = () => {
      if (!triggerAreaRef.current) return;
      const rect = triggerAreaRef.current.getBoundingClientRect();
      const isBottomVisible = rect.bottom <= window.innerHeight + threshold;
      if (
        isBottomVisible &&
        hasMoreRef.current &&
        !fetchingRef.current
      ) {
        setIsFetching(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  const nextPage = () => setPage((prev) => prev + 1);

  return {
    page,
    isFetching,
    hasMore,
    setIsFetching,
    setHasMore,
    nextPage,
    reset: () => {
      setPage(initialPage);
      setHasMore(inititalMore);
      setIsFetching(inititalFetching);
    },
  };
}
