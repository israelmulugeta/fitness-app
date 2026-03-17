export const ACTIVITY_LEVELS = {
  Sedentary: 1.2,
  Lightly: 1.375,
  Moderately: 1.55,
  Very: 1.725,
  Extra: 1.9,
};

export const KG_PER_LB = 0.45359237;
export const CM_PER_IN = 2.54;

export const toKg = (lbs) => lbs * KG_PER_LB;
export const toCm = (inches) => inches * CM_PER_IN;

export function navyBodyFat({ gender, waist_cm, neck_cm, hip_cm, height_cm }) {
  if (gender === 'Male') {
    return (
      495 /
        (1.0324 - 0.19077 * Math.log10(waist_cm - neck_cm) + 0.15456 * Math.log10(height_cm)) -
      450
    );
  }
  return (
    495 /
      (1.29579 - 0.35004 * Math.log10(waist_cm + hip_cm - neck_cm) + 0.221 * Math.log10(height_cm)) -
    450
  );
}

export function calculateMetrics({
  input_method,
  gender,
  age_years,
  height_cm,
  activity_level,
  target_rate_kg_per_week,
  weight_kg,
  body_fat_pct,
  waist_cm,
  neck_cm,
  hip_cm,
}) {
  let bf = body_fat_pct;

  if (input_method === 'tape_estimate') {
    bf = navyBodyFat({ gender, waist_cm, neck_cm, hip_cm, height_cm });
  }

  const isKatch = input_method === 'direct_bf' || input_method === 'tape_estimate';
  const lbm_kg = isKatch ? weight_kg * (1 - bf / 100) : null;
  const bmr = isKatch
    ? 370 + 21.6 * lbm_kg
    : 10 * weight_kg + 6.25 * height_cm - 5 * age_years + (gender === 'Male' ? 5 : -161);

  const tdee = bmr * ACTIVITY_LEVELS[activity_level];
  const goal_calories = tdee + (target_rate_kg_per_week * 7700) / 7;

  return {
    body_fat_pct: bf,
    lbm_kg,
    bmr,
    tdee,
    goal_calories,
  };
}

export function reminderDays(targetRate) {
  const absRate = Math.abs(targetRate);
  if (absRate >= 1) return 4;
  if (absRate >= 0.5) return 7;
  return 14;
}
