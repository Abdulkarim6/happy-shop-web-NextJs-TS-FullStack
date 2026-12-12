const NewArrivalsSkeleton = () => {
  return (
    <section className="w-full flex flex-col justify-center items-center mt-5 md:mt-10">
      <div className="h-8 md:h-9 lg:h-10 w-48 md:w-56 rounded-md bg-slate-200 animate-pulse mb-3 md:mb-5" />

      <div className="relative w-full px-8 md:px-12">
        <div className="absolute left-0.5 lg:left-1 top-1/2 -translate-y-1/2 size-6 md:size-8 rounded-full bg-slate-200 animate-pulse" />

        <div className="h-[350px] grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2 overflow-hidden">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className={`h-full w-full bg-slate-200 animate-pulse border border-slate-100 ${
                index === 1 || index === 2 ? "hidden md:block" : ""
              } ${index === 3 ? "hidden lg:block" : ""}`}
            />
          ))}
        </div>

        <div className="absolute right-0.5 lg:right-1 top-1/2 -translate-y-1/2 size-6 md:size-8 rounded-full bg-slate-200 animate-pulse" />
      </div>
    </section>
  );
};

export default NewArrivalsSkeleton;
