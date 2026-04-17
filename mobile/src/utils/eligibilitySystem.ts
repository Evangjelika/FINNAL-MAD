// src/utils/eligibilitySystem.ts

export interface EligibilityInput {
  income: number;
  dependents: number;
  employmentStatus: 'employed' | 'unemployed' | 'part-time' | 'self-employed';
  location: string;
  claimHistory?: number;
}

export interface EligibilityResult {
  status: 'Eligible' | 'Limited Access' | 'Not Eligible';
  score: number;
  explanation: string;
  rulesBased: {
    passed: string[];
    failed: string[];
    score: number;
  };
  aiScoring: {
    score: number;
    factors: string[];
  };
}

// **RULE-BASED ELIGIBILITY SYSTEM (Primary)**
const INCOME_THRESHOLD = 3000000; // IDR
const MINIMUM_DEPENDENTS_FOR_HIGH_INCOME = 2;

function calculateRuleBasedScore(input: EligibilityInput): { score: number; passed: string[]; failed: string[] } {
  const passed: string[] = [];
  const failed: string[] = [];
  let score = 0;

  // Rule 1: Income threshold (max 40 points)
  if (input.income < INCOME_THRESHOLD) {
    passed.push('Income is below threshold');
    score += 40;
  } else if (input.income < INCOME_THRESHOLD * 1.5 && input.dependents >= MINIMUM_DEPENDENTS_FOR_HIGH_INCOME) {
    passed.push('Income slightly above threshold but has dependents');
    score += 20;
  } else {
    failed.push('Income exceeds threshold');
  }

  // Rule 2: Employment status (max 30 points)
  if (input.employmentStatus === 'unemployed') {
    passed.push('Currently unemployed');
    score += 30;
  } else if (input.employmentStatus === 'part-time') {
    passed.push('Part-time employment');
    score += 20;
  } else if (input.employmentStatus === 'self-employed') {
    passed.push('Self-employed with variable income');
    score += 15;
  } else {
    failed.push('Full-time employment');
    score += 5;
  }

  // Rule 3: Dependents (max 30 points)
  if (input.dependents >= 3) {
    passed.push('Has 3 or more dependents');
    score += 30;
  } else if (input.dependents >= 2) {
    passed.push('Has 2 dependents');
    score += 20;
  } else if (input.dependents === 1) {
    passed.push('Has 1 dependent');
    score += 10;
  }

  // Rule 4: Claim history (anti-abuse - max 5 points)
  if (!input.claimHistory || input.claimHistory < 3) {
    passed.push('Low claim history (no abuse detected)');
    score += 5;
  } else if (input.claimHistory >= 3 && input.claimHistory < 10) {
    failed.push('Moderate claim history');
    score -= 5;
  } else {
    failed.push('High claim history (potential abuse)');
    score -= 10;
  }

  return { score: Math.max(0, Math.min(100, score)), passed, failed };
}

// **AI SCORING SYSTEM (Support/Enhancement)**
function calculateAIScore(input: EligibilityInput, ruleBasedScore: number): { score: number; factors: string[] } {
  const factors: string[] = [];
  let aiScore = ruleBasedScore;

  // AI Factor 1: Income-to-dependent ratio
  const incomePerDependent = input.dependents > 0 ? input.income / input.dependents : input.income;
  if (incomePerDependent < 500000) {
    factors.push('Very low income per dependent');
    aiScore += 10;
  } else if (incomePerDependent < 1000000) {
    factors.push('Low income per dependent');
    aiScore += 5;
  }

  // AI Factor 2: Location-based cost of living (Manado has moderate cost of living)
  factors.push('Location in Manado (moderate cost of living)');
  // Could adjust score based on local data

  // AI Factor 3: Employment stability scoring
  if (input.employmentStatus === 'unemployed' || input.employmentStatus === 'part-time') {
    factors.push('Unstable employment situation');
    aiScore += 5;
  }

  return {
    score: Math.max(0, Math.min(100, aiScore)),
    factors
  };
}

// **ELIGIBILITY THRESHOLD**
export function determineEligibilityStatus(score: number): 'Eligible' | 'Limited Access' | 'Not Eligible' {
  if (score >= 70) return 'Eligible';
  if (score >= 40) return 'Limited Access';
  return 'Not Eligible';
}

// **GENERATE HUMAN-FRIENDLY EXPLANATION**
function generateExplanation(
  status: 'Eligible' | 'Limited Access' | 'Not Eligible',
  ruleBased: { passed: string[]; failed: string[] },
  aiScore: number
): string {
  if (status === 'Eligible') {
    const reasons = ruleBased.passed.slice(0, 2).join(' and ');
    return `You're Eligible because ${reasons}.`;
  }

  if (status === 'Limited Access') {
    return `You have limited access to free food based on your current situation. Check back regularly for updates.`;
  }

  // Not Eligible
  if (ruleBased.failed.includes('Income exceeds threshold')) {
    return `Your income exceeds the assistance threshold. However, you may still qualify for discounted meals through our partner locations.`;
  }

  return `You currently don't qualify for free food assistance. Please reapply after 30 days if your situation changes.`;
}

// **MAIN ELIGIBILITY FUNCTION**
export function calculateEligibility(input: EligibilityInput): EligibilityResult {
  // Step 1: Calculate rule-based score
  const ruleBased = calculateRuleBasedScore(input);

  // Step 2: Calculate AI score
  const aiScoring = calculateAIScore(input, ruleBased.score);

  // Step 3: Determine final score (weighted average)
  // Rules: 70% weight, AI: 30% weight
  const finalScore = ruleBased.score * 0.7 + aiScoring.score * 0.3;

  // Step 4: Determine status
  const status = determineEligibilityStatus(finalScore);

  // Step 5: Generate explanation
  const explanation = generateExplanation(status, ruleBased, aiScoring.score);

  return {
    status,
    score: Math.round(finalScore),
    explanation,
    rulesBased: {
      passed: ruleBased.passed,
      failed: ruleBased.failed,
      score: ruleBased.score
    },
    aiScoring: {
      score: aiScoring.score,
      factors: aiScoring.factors
    }
  };
}

// **FUNCTION TO VERIFY IF USER CAN CLAIM FOOD**
export function canClaimFood(eligibilityStatus: 'Eligible' | 'Limited Access' | 'Not Eligible'): boolean {
  return eligibilityStatus === 'Eligible' || eligibilityStatus === 'Limited Access';
}

// **FUNCTION TO GET AVAILABLE DISCOUNT TIERS**
export function getAvailableDiscounts(eligibilityStatus: string): number[] {
  if (eligibilityStatus === 'Eligible') {
    return [25, 50, 75]; // All discounts + free food
  }
  if (eligibilityStatus === 'Limited Access') {
    return [25, 50]; // Limited discounts
  }
  return []; // No discounts
}
