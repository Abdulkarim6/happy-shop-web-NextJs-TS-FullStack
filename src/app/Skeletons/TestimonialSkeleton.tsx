const TestimonialsSkeleton = ({ count = 3 }: { count?: number }) => {
  return (
    <section>
      <div className="h-8 md:h-9 lg:h-10 w-64 md:w-80 rounded-md bg-slate-200 animate-pulse mx-auto mb-5 md:mb-7" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 px-3 md:px-5 mb-5">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="shadow-lg border-2 border-slate-100 rounded-xl px-2 md:px-3 py-5 md:py-8"
          >
            <div className="space-y-2">
              <div className="h-5 w-36 rounded bg-slate-200 animate-pulse" />
              <div className="h-4 w-24 rounded bg-slate-200 animate-pulse" />
            </div>

            <div className="my-5 flex gap-1.5">
              {Array.from({ length: 5 }).map((_, starIdx) => (
                <div
                  key={starIdx}
                  className="size-5 rounded-full bg-slate-200 animate-pulse"
                />
              ))}
            </div>

            <div className="space-y-2">
              <div className="h-4 w-full rounded bg-slate-200 animate-pulse" />
              <div className="h-4 w-11/12 rounded bg-slate-200 animate-pulse" />
              <div className="h-4 w-3/4 rounded bg-slate-200 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSkeleton;
