function Loader() {
  return (
    <div className="flex justify-center py-24" role="status">
      <div className="brutal bg-yellow flex items-center gap-4 px-6 py-4 font-display text-xl uppercase">
        <span className="size-6 border-[3px] border-text bg-accent animate-spin" />
        Loading…
      </div>
    </div>
  );
}

export default Loader;
