import { describe, expect, it } from 'vitest';
import { calculateMetrics, navyBodyFat, reminderDays, toCm, toKg } from './fitness';

describe('fitness formulas', () => {
  it('male mifflin quick acceptance case', () => {
    const metrics = calculateMetrics({
      input_method: 'mifflin_quick',
      gender: 'Male',
      age_years: 30,
      height_cm: 180,
      weight_kg: 80,
      activity_level: 'Moderately',
      target_rate_kg_per_week: -0.5,
    });

    expect(Math.round(metrics.bmr)).toBe(1780);
    expect(Math.round(metrics.tdee)).toBe(2759);
    expect(Math.round(metrics.goal_calories)).toBe(2209);
  });

  it('male tape estimate switches to katch', () => {
    const metrics = calculateMetrics({
      input_method: 'tape_estimate',
      gender: 'Male',
      age_years: 30,
      height_cm: 180,
      weight_kg: 80,
      waist_cm: 90,
      neck_cm: 40,
      activity_level: 'Moderately',
      target_rate_kg_per_week: 0,
    });

    expect(Number(metrics.body_fat_pct.toFixed(1))).toBeCloseTo(18.4, 1);
    expect(Math.round(metrics.bmr)).toBe(1780);
    expect(Math.round(metrics.tdee)).toBe(2759);
  });

  it('female navy formula with hip works', () => {
    const bf = navyBodyFat({ gender: 'Female', waist_cm: 75, neck_cm: 33, hip_cm: 95, height_cm: 165 });
    expect(bf).toBeGreaterThan(15);
    expect(bf).toBeLessThan(40);
  });

  it('reminder cadence logic works', () => {
    expect(reminderDays(-1)).toBe(4);
    expect(reminderDays(0.6)).toBe(7);
    expect(reminderDays(0.3)).toBe(14);
  });

  it('imperial conversion parity', () => {
    const metric = calculateMetrics({ input_method: 'mifflin_quick', gender: 'Male', age_years: 30, height_cm: 180, weight_kg: 80, activity_level: 'Moderately', target_rate_kg_per_week: 0 });
    const imperial = calculateMetrics({ input_method: 'mifflin_quick', gender: 'Male', age_years: 30, height_cm: toCm(70.8661417), weight_kg: toKg(176.36981), activity_level: 'Moderately', target_rate_kg_per_week: 0 });
    expect(Math.round(imperial.tdee)).toBe(Math.round(metric.tdee));
  });
});
