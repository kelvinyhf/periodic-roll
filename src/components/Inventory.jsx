import ELEMENTS from "../database";

const TIER_BORDER_CLASSES = {
  1: "border-white",
  2: "border-sky-400",
  3: "border-amber-400",
  4: "border-violet-300",
  5: "border-[#dc143c]"
};

export default function Inventory({ inventory }) {
  const sortedEntries = Object.entries(inventory)
    .filter(([symbol]) => Boolean(ELEMENTS[symbol]))
    .sort(([symbolA], [symbolB]) => {
      const a = ELEMENTS[symbolA];
      const b = ELEMENTS[symbolB];
      const aIsElement = a.chance !== undefined;
      const bIsElement = b.chance !== undefined;

      if (aIsElement && bIsElement) {
        if (b.chance !== a.chance) return b.chance - a.chance;
      } else if (aIsElement !== bIsElement) {
        return aIsElement ? -1 : 1;
      } else if ((b.addLuck || 0) !== (a.addLuck || 0)) {
        return (b.addLuck || 0) - (a.addLuck || 0);
      }

      return a.name.localeCompare(b.name);
    });

  return (
    <section className="w-full max-w-6xl mx-auto flex-1 flex flex-col justify-between items-center gap-8">
      <div className="w-full flex flex-col items-start gap-2">
        <h2 className="text-4xl font-bold">Inventory</h2>
        <p>Always keep an eye on your inventory!</p>
      </div>

      <ul className="w-full flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 content-start">
        {sortedEntries.map(([symbol, count]) => {
          const elementData = ELEMENTS[symbol];
          const borderClass = TIER_BORDER_CLASSES[elementData.tier] || "border-white";
          return (
            <li key={symbol} className={`w-full border ${borderClass} px-4 py-3 flex flex-col justify-between gap-2`}>
              <div className="flex justify-between items-start gap-2">
                <span className="font-semibold">{ elementData.name } ({ symbol })</span>
                <span className="shrink-0">x{ count }</span>
              </div>
              <span className="text-sm text-slate-300">
                { elementData.chance !== undefined
                  ? `1 in ${elementData.chance.toLocaleString()}`
                  : `+${elementData.addLuck} Luck` }
              </span>
            </li>
          );
        })}
      </ul>

    </section>
  );
}
