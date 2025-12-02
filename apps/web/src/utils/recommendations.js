// Intelligent recommendation engine for needs
// Uses rule-based scoring to suggest which needs a donor should fund

const WEIGHTS = {
  urgency: 0.4,
  categoryMatch: 0.3,
  remainingSmall: 0.2,
  deadline: 0.1,
};

// Calculate urgency score (0-1)
const calculateUrgencyScore = (urgency) => {
  const urgencyMap = {
    high: 1.0,
    medium: 0.6,
    low: 0.3,
  };
  return urgencyMap[urgency] || 0.5;
};

// Calculate deadline score (closer deadline = higher score)
const calculateDeadlineScore = (deadline) => {
  const deadlineDate = new Date(deadline);
  const today = new Date();
  const daysUntilDeadline = Math.ceil(
    (deadlineDate - today) / (1000 * 60 * 60 * 24),
  );

  if (daysUntilDeadline < 0) return 0; // Past deadline
  if (daysUntilDeadline <= 7) return 1.0; // Within a week
  if (daysUntilDeadline <= 14) return 0.8; // Within two weeks
  if (daysUntilDeadline <= 30) return 0.6; // Within a month
  return 0.3; // More than a month
};

// Calculate category match score based on donor preferences
const calculateCategoryMatchScore = (category, donorPreferences) => {
  if (!donorPreferences || Object.keys(donorPreferences).length === 0) {
    return 0.5; // Neutral if no preferences
  }

  const totalDonations = Object.values(donorPreferences).reduce(
    (sum, count) => sum + count,
    0,
  );
  const categoryDonations = donorPreferences[category] || 0;

  return categoryDonations / totalDonations;
};

// Calculate remaining amount score (smaller remaining = higher score for quick wins)
const calculateRemainingScore = (targetAmount, currentAmount) => {
  const remaining = targetAmount - currentAmount;
  const percentRemaining = remaining / targetAmount;

  // Prefer needs that are close to completion (20-80% funded)
  if (percentRemaining <= 0.2) return 1.0; // Almost done
  if (percentRemaining <= 0.5) return 0.8; // Halfway there
  if (percentRemaining <= 0.8) return 0.6; // Good progress
  return 0.4; // Just started
};

// Calculate overall score for a need
const calculateNeedScore = (need, donorPreferences) => {
  const urgencyScore = calculateUrgencyScore(need.urgency);
  const deadlineScore = calculateDeadlineScore(need.deadline);
  const categoryScore = calculateCategoryMatchScore(
    need.category,
    donorPreferences,
  );
  const remainingScore = calculateRemainingScore(
    need.targetAmount,
    need.currentAmount,
  );

  const totalScore =
    urgencyScore * WEIGHTS.urgency +
    categoryScore * WEIGHTS.categoryMatch +
    remainingScore * WEIGHTS.remainingSmall +
    deadlineScore * WEIGHTS.deadline;

  return {
    score: totalScore,
    breakdown: {
      urgencyScore,
      deadlineScore,
      categoryScore,
      remainingScore,
    },
  };
};

// Get recommended needs for a donor
export const getRecommendedNeeds = (allNeeds, donorPreferences, limit = 5) => {
  // Filter out fully funded needs
  const activeNeeds = allNeeds.filter(
    (need) => need.currentAmount < need.targetAmount,
  );

  // Calculate scores for all active needs
  const scoredNeeds = activeNeeds.map((need) => ({
    ...need,
    ...calculateNeedScore(need, donorPreferences),
  }));

  // Sort by score (highest first) and return top N
  return scoredNeeds.sort((a, b) => b.score - a.score).slice(0, limit);
};

// Get urgency badge info
export const getUrgencyBadge = (need) => {
  const deadlineDate = new Date(need.deadline);
  const today = new Date();
  const daysUntilDeadline = Math.ceil(
    (deadlineDate - today) / (1000 * 60 * 60 * 24),
  );
  const percentFunded = (need.currentAmount / need.targetAmount) * 100;

  if (need.urgency === "high" && daysUntilDeadline <= 7) {
    return { label: "URGENT", color: "bg-red-500", textColor: "text-white" };
  }

  if (daysUntilDeadline <= 14 && percentFunded < 50) {
    return {
      label: "TIME SENSITIVE",
      color: "bg-orange-500",
      textColor: "text-white",
    };
  }

  if (percentFunded >= 80) {
    return {
      label: "ALMOST THERE",
      color: "bg-green-500",
      textColor: "text-white",
    };
  }

  if (need.urgency === "high") {
    return {
      label: "HIGH PRIORITY",
      color: "bg-[#FFB74D]",
      textColor: "text-black",
    };
  }

  return null;
};

// Format remaining days
export const formatDeadline = (deadline) => {
  const deadlineDate = new Date(deadline);
  const today = new Date();
  const daysUntilDeadline = Math.ceil(
    (deadlineDate - today) / (1000 * 60 * 60 * 24),
  );

  if (daysUntilDeadline < 0) return "Expired";
  if (daysUntilDeadline === 0) return "Today";
  if (daysUntilDeadline === 1) return "1 day left";
  if (daysUntilDeadline <= 30) return `${daysUntilDeadline} days left`;

  const weeks = Math.ceil(daysUntilDeadline / 7);
  return `${weeks} weeks left`;
};

export default {
  getRecommendedNeeds,
  getUrgencyBadge,
  formatDeadline,
};
