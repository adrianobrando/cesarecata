import type { ReactNode } from "react";

function Block({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-light-blue motion-reduce:animate-none ${className}`}
    />
  );
}

function LoadingRegion({
  label,
  className = "",
  children,
  ...rest
}: {
  label: string;
  className?: string;
  children: ReactNode;
  "data-dates-loading"?: boolean;
}) {
  return (
    <div role="status" className={className} {...rest}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

export function EventListSkeleton() {
  return (
    <LoadingRegion label="Caricamento degli eventi..." className="mt-10">
      <Block className="h-9 w-44" />
      <div className="mt-6 divide-y divide-gray-200">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center"
          >
            <Block className="h-12 w-24 shrink-0" />
            <div className="min-w-0 flex-1 space-y-3">
              <Block className="h-6 w-3/4" />
              <Block className="h-4 w-1/2" />
            </div>
            <Block className="h-9 w-36 rounded-full" />
          </div>
        ))}
      </div>
    </LoadingRegion>
  );
}

export function ShowGridSkeleton() {
  return (
    <LoadingRegion label="Caricamento degli spettacoli...">
      <div className="flex gap-6 overflow-hidden">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <Block
            key={item}
            className="min-h-[360px] w-[85%] shrink-0 rounded-[21px] sm:w-[calc((100%_-_1.5rem)_/_2)] lg:w-[calc((100%_-_3rem)_/_3)] xl:w-[calc((100%_-_7.5rem)_/_6)]"
          />
        ))}
      </div>
    </LoadingRegion>
  );
}

export function SearchResultsSkeleton() {
  return (
    <LoadingRegion label="Caricamento dei risultati..." className="mt-8">
      <Block className="h-8 w-40" />
      <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="space-y-4 rounded-2xl bg-white p-6">
            <Block className="h-6 w-3/4" />
            <Block className="h-4 w-full" />
            <Block className="h-4 w-5/6" />
            <Block className="h-4 w-2/3" />
          </div>
        ))}
      </div>
    </LoadingRegion>
  );
}

export function ShowDatesSkeleton() {
  return (
    <LoadingRegion label="Caricamento delle date..." className="mt-8 lg:mt-0" data-dates-loading>
      <Block className="h-8 w-40" />
      <div className="mt-4 flex flex-col gap-4 py-4 sm:flex-row sm:flex-wrap sm:items-center">
        <Block className="h-12 w-24 shrink-0" />
        <div className="min-w-48 flex-1 space-y-3">
          <Block className="h-6 w-3/4" />
          <Block className="h-4 w-1/2" />
        </div>
        <Block className="h-9 w-36 rounded-full" />
      </div>
    </LoadingRegion>
  );
}
