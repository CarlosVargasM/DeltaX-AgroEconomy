/** Synthetic agricultural margin and household scenario, in integer USD cents. */
export const demoMetadata = Object.freeze({
  date: "2026-12-06",
  currency: "USD",
  kind: "demo",
  confidence: null,
});

export const periods = Object.freeze(["2025", "2026", "2027"]);
const phases = ["historical", "current", "projected"];
const producerIds = Array.from({ length: 6 }, (_, index) =>
  `productor-demo-0${index + 1}`,
);
export const demoScales = Object.freeze({
  region: Object.freeze(["piloto-demo"]),
  municipality: Object.freeze(["municipio-demo-a", "municipio-demo-b"]),
  producer: Object.freeze(producerIds),
});

const kinds = ["real", "estimated", "projected", "demo"];
const minimumHouseholds = 3;
const demoProducers = [
  { crop: "maize", quantities: [1160, 1250, 1310], costs: [30600, 32025, 33700] },
  { crop: "maize", quantities: [950, 1100, 1150], costs: [30000, 35200, 37800] },
  { crop: "beans", quantities: [410, 450, 510], costs: [27300, 29000, 31500] },
  { crop: "maize", quantities: [1080, 1010, 1290], costs: [31200, 37900, 40100] },
  { crop: "beans", quantities: [370, 395, 430], costs: [21000, 25000, 27250] },
  { crop: "beans", quantities: [480, 525, 555], costs: [28500, 33250, 36000] },
];
const prices = { maize: [35, 37, 38], beans: [75, 81, 85] };

function emptyAmounts() {
  return { revenueCents: 0, costCents: 0, marginCents: 0, count: 0 };
}

function addAmounts(target, revenueCents, costCents) {
  target.revenueCents += revenueCents;
  target.costCents += costCents;
  target.marginCents += revenueCents - costCents;
  target.count += 1;
}

/**
 * Summarize the bundled demo by crop and period for one selected scope.
 * Demo is the only bundled provenance. Other provenance filters return no rows.
 */
export function summarize({
  scale = "region",
  area = "all",
  period = "all",
  kind = "demo",
} = {}) {
  if (!Object.hasOwn(demoScales, scale)) throw new RangeError("scale");
  if (area !== "all" && !demoScales[scale].includes(area)) throw new RangeError("area");
  if (period !== "all" && !periods.includes(period)) throw new RangeError("period");
  if (!kinds.includes(kind)) throw new RangeError("kind");

  const totals = emptyAmounts();
  if (kind !== "demo") return { rows: [], totals, family: null };

  const groups = new Map();
  const households = new Set();
  let availableCents = 0;
  demoProducers.forEach(({ crop, quantities, costs }, producerIndex) => {
    const producer = producerIds[producerIndex];
    const locations = {
      region: demoScales.region[0],
      municipality: demoScales.municipality[Math.floor(producerIndex / 3)],
      producer,
    };
    if (area !== "all" && area !== locations[scale]) return;
    households.add(producer);

    periods.forEach((recordPeriod, periodIndex) => {
      if (period !== "all" && period !== recordPeriod) return;
      const key = `${recordPeriod}-${crop}`;
      if (!groups.has(key)) {
        groups.set(key, {
          period: recordPeriod, phase: phases[periodIndex], crop, ...emptyAmounts(),
        });
      }
      const revenueCents = quantities[periodIndex] * prices[crop][periodIndex];
      addAmounts(groups.get(key), revenueCents, costs[periodIndex]);
      addAmounts(totals, revenueCents, costs[periodIndex]);
      // The demo allocates 50% of each positive producer-period margin
      // to its household and rounds down to a whole cent.
      availableCents += Math.floor(Math.max(0, revenueCents - costs[periodIndex]) / 2);
    });
  });

  const rows = [...groups.values()].sort(
    (first, second) => first.period.localeCompare(second.period)
      || first.crop.localeCompare(second.crop),
  );
  // There is one synthetic household per producer.
  const family = scale !== "producer" && households.size >= minimumHouseholds
    ? { households: households.size, marginCents: totals.marginCents, availableCents }
    : null;
  return { rows, totals, family };
}
