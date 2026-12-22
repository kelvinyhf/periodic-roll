export default function Roll({ handleRoll, lastRollResult, rolls, isAutoRolling, toggleAutoRoll }) {
  return (
    <section className="w-full max-w-6xl mx-auto flex-1 flex flex-col justify-between items-center">
      <div className="w-full flex flex-col items-start gap-2">
        <h2 className="text-4xl font-bold">Roll</h2>
        <p>Click the roll button below!</p>
      </div>

      <div key={rolls} className="flex flex-col items-center gap-2 animate-roll-shift">
        <span className="text-lg font-semibold">{ lastRollResult?.data?.name || "Nothing" } ({ lastRollResult?.result || "N/A" })</span>
        <span>1 in { lastRollResult?.data?.chance ? lastRollResult.data.chance.toLocaleString() : "1" }</span>
      </div>
      
      <div className="w-full flex gap-3">
        <button
          onClick={handleRoll}
          className="flex-1 px-3 sm:px-4 py-2 text-base sm:text-lg font-medium border border-white hover:bg-slate-100/15 active:bg-slate-100/30 cursor-pointer"
        >
          Roll
        </button>
        <button
          onClick={toggleAutoRoll}
          aria-pressed={isAutoRolling}
          className={`px-3 sm:px-4 py-2 text-base sm:text-lg font-medium border whitespace-nowrap cursor-pointer transition-colors ${
            isAutoRolling
              ? "border-emerald-300 bg-emerald-600/30 text-emerald-100 hover:bg-emerald-600/40 active:bg-emerald-600/50"
              : "border-white hover:bg-slate-100/15 active:bg-slate-100/30"
          }`}
        >
          { isAutoRolling ? "Auto: ON" : "Auto: OFF" }
        </button>
      </div>
    </section>
  );
}
