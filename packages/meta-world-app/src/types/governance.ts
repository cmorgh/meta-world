/**
 * Types for the Intergalactic Republic governance system
 */

export interface CouncilMember {
  id: string;
  username: string;
  galaxyId: string;
  galaxyDomain: string;
  electedAt: Date;
  termEndsAt: Date;
  isActive: boolean;
  votingPower: number;
}

export interface SubmissionStatus {
  id: string;
  url: string;
  domain: string;
  description?: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: Date;
  reviewedAt?: Date;
  reviewedBy?: string;
  reviewNotes?: string;
  aiRecommendation?: {
    decision: 'approve' | 'review' | 'reject';
    confidence: number;
    reasoning: string;
    soulId: {
      creativity: number;
      ethics: number;
      richness: number;
      soulfulUx: number;
    };
  };
}

export interface GalaxyProfile {
  id: string;
  domain: string;
  title: string;
  description?: string;
  soulId: {
    creativity: number;
    ethics: number;
    richness: number;
    soulfulUx: number;
  };
  soulGlyphData: any; // Generative art parameters
  sitemapData: any; // Full sitemap JSON
  approvedAt: Date;
  lastUpdated: Date;
  representativeId?: string;
  metrics: {
    totalVisits: number;
    averageSessionTime: number;
    lastVisitedAt?: Date;
  };
}

export interface Election {
  id: string;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  candidates: ElectionCandidate[];
  results?: ElectionResults;
}

export interface ElectionCandidate {
  galaxyId: string;
  galaxyDomain: string;
  nominatedBy: string;
  statement: string;
  votes: number;
}

export interface ElectionResults {
  totalVotes: number;
  winners: string[]; // Galaxy IDs of elected council members
  turnoutPercentage: number;
  completedAt: Date;
}

export interface Vote {
  id: string;
  electionId: string;
  voterId: string; // Galaxy ID of voting galaxy
  candidateId: string; // Galaxy ID of candidate
  votedAt: Date;
}

export interface CurationDecision {
  id: string;
  submissionId: string;
  decisionType: 'ai_recommend' | 'council_approve' | 'council_reject';
  decidedBy?: string; // Council member ID
  reasoning: string;
  decidedAt: Date;
  metadata?: any;
}

export interface GovernanceStats {
  totalGalaxies: number;
  pendingSubmissions: number;
  activeCouncilMembers: number;
  currentElection?: {
    id: string;
    title: string;
    endsAt: Date;
    totalVotes: number;
  };
  recentDecisions: CurationDecision[];
}