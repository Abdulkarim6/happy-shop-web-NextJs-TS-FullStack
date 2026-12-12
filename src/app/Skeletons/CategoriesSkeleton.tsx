
const CategoriesSkeleton = () => {
    return (
      <section className="flex flex-col justify-center items-center w-full">
        <div className="h-6 w-56 rounded-md bg-slate-200 animate-pulse" />
        
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-3 mt-3 lg:mt-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="w-full h-[350px] md:h-[450px] rounded-lg bg-slate-200 animate-pulse"
            />
          ))}
        </div>
      </section>
    );
};

export default CategoriesSkeleton;