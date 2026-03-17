const PROFILE_KEY = 'yfc_profile';
const MEASUREMENTS_KEY = 'yfc_measurements';

export const localStore = {
  async getProfile() {
    const data = localStorage.getItem(PROFILE_KEY);
    return data ? JSON.parse(data) : null;
  },
  async saveProfile(profile) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    return profile;
  },
  async getMeasurements() {
    const data = localStorage.getItem(MEASUREMENTS_KEY);
    return data ? JSON.parse(data) : [];
  },
  async addMeasurement(measurement) {
    const old = await this.getMeasurements();
    const next = [measurement, ...old].sort((a, b) => (a.date < b.date ? 1 : -1));
    localStorage.setItem(MEASUREMENTS_KEY, JSON.stringify(next));
    return measurement;
  },
};
