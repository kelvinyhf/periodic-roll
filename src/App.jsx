import { useState, useRef, useEffect, useCallback } from "react";
import { Engine } from "./engine";
import Roll from "./components/Roll";
import Inventory from "./components/Inventory";
import Reactor from "./components/Reactor";

const AUTO_ROLL_INTERVAL_MS = 500;

export default function App() {
  const engineRef = useRef(new Engine());
  const [stats, setStats] = useState({
    rolls: 0,
    luck: 1,
    inventory: {}
  });
  const [lastRollResult, setLastRollResult] = useState(null);
  const [currentPage, setCurrentPage] = useState("roll");
  const [isAutoRolling, setIsAutoRolling] = useState(false);
  const rollSfx = useRef(new Audio("/sfxs/roll.mp3"));

  const handleRoll = useCallback(() => {

    // Play roll sfx
    rollSfx.current.currentTime = 0;
    rollSfx.current.play().catch(() => {});

    // Roll once, set and display the result
    const result = engineRef.current.roll();
    setStats({
      rolls: engineRef.current.stats.rolls,
      luck: engineRef.current.stats.luck,
      inventory: { ...engineRef.current.stats.inventory }
    });
    setLastRollResult(result);

  }, []);

  // Keep auto-rolling across pages while enabled
  useEffect(() => {
    if (!isAutoRolling) return;

    const intervalId = setInterval(() => {
      handleRoll();
    }, AUTO_ROLL_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [isAutoRolling, handleRoll]);

  function toggleAutoRoll() {
    const next = !isAutoRolling;
    setIsAutoRolling(next);
    if (next) {
      handleRoll();
    }
  }

  function handleCraft(added) {
    const craftedFormula = engineRef.current.craft(added);
    setStats({
      rolls: engineRef.current.stats.rolls,
      luck: engineRef.current.stats.luck,
      inventory: { ...engineRef.current.stats.inventory }
    });
    return craftedFormula;
  }
  
  return (
    <div className="min-h-svh flex flex-col justify-between items-center">
      
      {/* Stats Display */}
      <header className="fixed top-0 left-0 right-0 bg-slate-900 p-4 border-b-2 border-slate-300 flex justify-center items-center gap-4 sm:gap-12">
        <h1 className="hidden" aria-hidden="true">Periodic Roll</h1>
        <span className="bg-blue-600/40 border-b border-blue-200 min-w-16 px-2 py-1 font-semibold text-sm text-right">{ stats.rolls } Rolls</span>
        <span className="bg-yellow-600/40 border-b border-yellow-200 min-w-16 px-2 py-1 font-semibold text-sm text-right">{ stats.luck } Luck</span>
        {isAutoRolling && (
          <button
            onClick={toggleAutoRoll}
            title="Click to stop Auto Roll"
            className="bg-emerald-600/40 border-b border-emerald-200 min-w-[6.5rem] px-2 py-1 font-semibold text-sm whitespace-nowrap flex items-center justify-center gap-1.5 hover:bg-emerald-600/55 active:bg-emerald-600/70 cursor-pointer"
          >
            <span className="shrink-0 w-2 h-2 rounded-full bg-emerald-300 animate-pulse" aria-hidden="true" />
            <span>Auto{ currentPage !== "roll" && lastRollResult?.result ? `: ${lastRollResult.result}` : "" }</span>
          </button>
        )}
      </header>

      {/* Main Content */}
      <main className="w-full px-12 pt-24 pb-28 flex-1 flex flex-col">
        {currentPage === "roll" && (
          <Roll
            handleRoll={handleRoll}
            lastRollResult={lastRollResult}
            rolls={stats.rolls}
            isAutoRolling={isAutoRolling}
            toggleAutoRoll={toggleAutoRoll}
          />
        )}
        {currentPage === "inventory" && <Inventory inventory={stats.inventory} />}
        {currentPage === "reactor" && <Reactor handleCraft={handleCraft} inventory={stats.inventory} />}
      </main>
      
      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 pt-3 pb-6 border-t border-slate-300 flex justify-evenly items-center">
        <button onClick={() => setCurrentPage("roll")} className={`${currentPage === "roll" && "font-semibold bg-slate-100/5"} px-4 py-1 border-b border-white hover:bg-slate-100/10 active:bg-slate-100/20`}>
          Roll
        </button>
        <button onClick={() => setCurrentPage("inventory")} className={`${currentPage === "inventory" && "font-semibold bg-slate-100/5"} px-4 py-1 border-b border-white hover:bg-slate-100/10 active:bg-slate-100/20`}>
          Inventory
        </button>
        <button onClick={() => setCurrentPage("reactor")} className={`${currentPage === "reactor" && "font-semibold bg-slate-100/5"} px-4 py-1 border-b border-white hover:bg-slate-100/10 active:bg-slate-100/20`}>
          Reactor
        </button>
      </nav>

    </div>
  );
}
