import ELEMENTS from "./database";

const LUCK_MILESTONES = [
  [100, 5],
  [1000, 25],
  [10000, 100],
  [100000, 250],
  [1000000, 500]
];

function calculateLuckFromRolls(rolls) {
  if (rolls <= 0) return 1;
  if (rolls <= 100) return Math.round(1 + (rolls / 100) * 4);

  for (let i = 0; i < LUCK_MILESTONES.length - 1; i++) {
    const [r0, l0] = LUCK_MILESTONES[i];
    const [r1, l1] = LUCK_MILESTONES[i + 1];
    if (rolls <= r1) {
      const t = (Math.log10(rolls) - Math.log10(r0)) / (Math.log10(r1) - Math.log10(r0));
      return Math.round(l0 * Math.pow(l1 / l0, t));
    }
  }

  // Continue scaling smoothly beyond 1M rolls using the 100k->1M exponent (log10(2))
  return Math.round(500 * Math.pow(rolls / 1000000, Math.log10(2)));
}

export class Engine {
  constructor() {
    this.stats = {
      rolls: 0,
      luck: 1,
      inventory: {}
    };
  }

  recalculateLuck() {
    this.stats.luck = calculateLuckFromRolls(this.stats.rolls);
  }
  
  roll() {
    this.stats.rolls++;
    
    // Sort elements by chance
    const sortedElements = Object.values(ELEMENTS)
      .filter(el => el.chance !== undefined)
      .sort((a, b) => b.chance - a.chance);
    let pickedElement = ELEMENTS.H;

    // Get the element
    const luckPower = Math.pow(this.stats.luck, 1.5);
    const weights = sortedElements.map(el => {
      const effectiveChance = Math.max(1, el.chance / luckPower);
      return Math.pow(1 / effectiveChance, 1.35);
    });
    const totalWeight = weights.reduce((sum, w) => sum + w, 0);
    let rollValue = Math.random() * totalWeight;

    for (let i = 0; i < sortedElements.length; i++) {
      rollValue -= weights[i];
      if (rollValue <= 0) {
        pickedElement = sortedElements[i];
        break;
      }
    }
    
    // Add the selected element to inventory
    const symbol = pickedElement.symbol;
    if (!this.stats.inventory[symbol]) this.stats.inventory[symbol] = 0;
    this.stats.inventory[symbol]++;
    this.recalculateLuck();
    
    // Return values for rendering the result
    return {
      result: symbol,
      data: pickedElement,
    };

  }
  
}
