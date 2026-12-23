export default function MobileWrapper({ children }) {
  return (
    <div className="min-h-screen w-full bg-[#e6eefb] md:py-6 md:px-4 flex items-center justify-center">
      <div
        id="app-scroll-container"
        className="relative w-full min-h-screen md:min-h-0 md:h-[850px] md:max-h-[92vh] md:max-w-[430px] bg-[#f7f9fd] md:rounded-[2.5rem] md:border-[7px] md:border-[#182032] md:shadow-phone flex flex-col overflow-hidden"
      >
        {children}
      </div>
    </div>
  );
}
