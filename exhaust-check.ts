// alerLevel (harus masuk semuanya ke dalam switch case)
const AlertLevel = {
  Unknown: -1,
  Low: 1,
  Medium: 2,
  High: 3,
} as const;

// indicationColor (harus masuk semuanya ke dalam switch case)
type IndicationColor = 'red' | 'yellow' | 'blue' | 'grey';

type AlertLevelType = (typeof AlertLevel)[keyof typeof AlertLevel];

const getIndicatorColor = (level: AlertLevelType): IndicationColor => {
  switch (level) {
    case AlertLevel.Low:
      return 'blue';
    case AlertLevel.Medium:
      return 'yellow';
    case AlertLevel.High:
      return 'red';
    case AlertLevel.Unknown:
      return 'grey';
    default:
      // Exhaustive check untuk memastikan semua level alert sudah ditangani
      const _exhaustiveCheck: never = level;
      throw new Error(_exhaustiveCheck);
  }
};