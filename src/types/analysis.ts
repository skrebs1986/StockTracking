export type Recommendation = 'BUY' | 'SELL' | 'HOLD';
export type ConfidenceLevel = 'High' | 'Medium' | 'Low';

export interface AIAnalysis {
  recommendation: Recommendation;
  confidence: ConfidenceLevel;
  insights: string[];
  technicalSummary: string;
  riskFactors: string[];
  priceTargets: {
    shortTerm: number;
    mediumTerm: number;
  };
  disclaimer: string;
  generatedAt: string;
}
