export const getAdaptiveGoalAdjustments = (user, metrics, logs) => {
  if (metrics.length < 2) return null;

  const latest = metrics[metrics.length - 1];
  const previous = metrics[metrics.length - 2];
  const weightDiff = latest.weight - previous.weight;
  
  let suggestion = "";
  let newTdee = user.tdee;

  if (user.goal === 'Weight Loss') {
    if (weightDiff > 0) {
      suggestion = "Weight is increasing. Reducing daily TDEE target by 100 kcal.";
      newTdee -= 100;
    } else if (weightDiff === 0) {
      suggestion = "Weight is plateauing. Increasing activity multiplier suggested.";
    } else {
      suggestion = "Weight loss on track. Maintain current targets.";
    }
  } else if (user.goal === 'Muscle Gain') {
    if (weightDiff <= 0) {
      suggestion = "Weight is stable or decreasing. Increasing daily TDEE target by 150 kcal for surplus.";
      newTdee += 150;
    } else {
      suggestion = "Muscle gain on track. Maintain caloric surplus.";
    }
  }

  return {
    suggestion,
    newTdee,
    isAdjustmentNeeded: Math.abs(weightDiff) > 0.5 || weightDiff === 0
  };
};
