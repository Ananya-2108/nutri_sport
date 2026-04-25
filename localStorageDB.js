const KEYS = {
  USERS: 'nutrisport_users',
  CURRENT_USER: 'nutrisport_current_user',
  MEALS: 'nutrisport_meals',
  WORKOUTS: 'nutrisport_workouts',
  HYDRATION: 'nutrisport_hydration',
  METRICS: 'nutrisport_metrics',
  SETTINGS: 'nutrisport_settings',
};

const get = (key) => JSON.parse(localStorage.getItem(key)) || [];
const set = (key, data) => localStorage.setItem(key, JSON.stringify(data));

export const db = {
  // Auth & Users
  getUsers: () => get(KEYS.USERS),
  saveUser: (user) => {
    const users = get(KEYS.USERS);
    const existing = users.findIndex(u => u.email === user.email);
    if (existing >= 0) {
      users[existing] = { ...users[existing], ...user };
    } else {
      users.push(user);
    }
    set(KEYS.USERS, users);
  },
  getCurrentUser: () => JSON.parse(localStorage.getItem(KEYS.CURRENT_USER)),
  setCurrentUser: (user) => localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user)),
  logout: () => localStorage.removeItem(KEYS.CURRENT_USER),

  // Tracking
  getLogs: (key, userId) => get(key).filter(log => log.userId === userId),
  addLog: (key, log) => {
    const logs = get(key);
    logs.push({ ...log, id: Date.now(), timestamp: new Date().toISOString() });
    set(key, logs);
  },
  deleteLog: (key, id) => {
    const logs = get(key);
    const filtered = logs.filter(l => l.id !== id);
    set(key, filtered);
  },

  // Specialized helpers
  addMeal: (meal) => db.addLog(KEYS.MEALS, meal),
  deleteMeal: (id) => db.deleteLog(KEYS.MEALS, id),
  addWorkout: (workout) => db.addLog(KEYS.WORKOUTS, workout),
  deleteWorkout: (id) => db.deleteLog(KEYS.WORKOUTS, id),
  updateHydration: (userId, amount) => {
    const today = new Date().toISOString().split('T')[0];
    const logs = get(KEYS.HYDRATION);
    const index = logs.findIndex(l => l.userId === userId && l.date === today);
    if (index >= 0) {
      logs[index].amount = amount;
    } else {
      logs.push({ userId, date: today, amount, timestamp: new Date().toISOString() });
    }
    set(KEYS.HYDRATION, logs);
  },
  getTodayHydration: (userId) => {
    const today = new Date().toISOString().split('T')[0];
    return get(KEYS.HYDRATION).find(l => l.userId === userId && l.date === today)?.amount || 0;
  },

  // Body Metrics
  addMetric: (userId, metric) => {
    const metrics = get(KEYS.METRICS);
    metrics.push({ ...metric, userId, id: Date.now(), timestamp: new Date().toISOString() });
    set(KEYS.METRICS, metrics);
  },
  getMetrics: (userId) => get(KEYS.METRICS).filter(m => m.userId === userId),

  KEYS
};
