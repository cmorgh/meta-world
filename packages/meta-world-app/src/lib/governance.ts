/**
 * Governance Service - The Intergalactic Republic
 * Manages submissions, elections, and council decisions
 */

import { prisma } from './prisma';
import { MetaWorldCrawler } from '@sitemap/crawler';
import type {
  SubmissionStatus,
  GalaxyProfile,
  Election,
  CouncilMember,
  GovernanceStats,
  CurationDecision
} from '$types/governance';

export class GovernanceService {
  /**
   * Submit a website for inclusion in MetaWorld
   */
  static async submitWebsite(
    url: string,
    description?: string
  ): Promise<{ success: boolean; submissionId?: string; error?: string }> {
    try {
      // Validate URL
      let normalizedUrl: URL;
      try {
        normalizedUrl = new URL(url);
      } catch {
        return { success: false, error: 'Invalid URL format' };
      }

      // Check if already submitted or exists
      const existing = await prisma.submission.findFirst({
        where: { url: normalizedUrl.toString() }
      });

      if (existing) {
        return { success: false, error: 'Website already submitted' };
      }

      // Create submission
      const submission = await prisma.submission.create({
        data: {
          url: normalizedUrl.toString(),
          description: description?.trim() || null,
          status: 'PENDING'
        }
      });

      // Start AI analysis in background
      this.analyzeSubmissionWithAI(submission.id).catch(console.error);

      return { success: true, submissionId: submission.id };

    } catch (error) {
      console.error('Submission error:', error);
      return { success: false, error: 'Failed to submit website' };
    }
  }

  /**
   * Analyze submission with AI (Soul ID generation)
   */
  private static async analyzeSubmissionWithAI(submissionId: string): Promise<void> {
    try {
      const submission = await prisma.submission.findUnique({
        where: { id: submissionId }
      });

      if (!submission || submission.status !== 'PENDING') return;

      console.log(`🤖 Starting AI analysis for: ${submission.url}`);

      const crawler = new MetaWorldCrawler();
      const result = await crawler.crawl(submission.url, {
        maxPages: 20,
        maxDepth: 3,
        screenshotSize: { width: 512, height: 512 }
      });

      if (result.success && result.data) {
        // Calculate average Soul ID from all pages
        const soulIds = result.data.nodes
          .map(node => node.soulId)
          .filter(Boolean);

        if (soulIds.length > 0) {
          const avgSoulId = {
            creativity: soulIds.reduce((sum, s) => sum + s!.creativity, 0) / soulIds.length,
            ethics: soulIds.reduce((sum, s) => sum + s!.ethics, 0) / soulIds.length,
            richness: soulIds.reduce((sum, s) => sum + s!.richness, 0) / soulIds.length,
            soulfulUx: soulIds.reduce((sum, s) => sum + s!.soulfulUx, 0) / soulIds.length
          };

          // Generate AI recommendation
          const overallScore = (
            avgSoulId.creativity +
            avgSoulId.ethics +
            avgSoulId.richness +
            avgSoulId.soulfulUx
          ) / 4;

          let decision: 'approve' | 'review' | 'reject';
          let reasoning: string;

          if (overallScore >= 0.7 && avgSoulId.ethics >= 0.6) {
            decision = 'approve';
            reasoning = 'High overall Soul ID with strong ethical foundation. Demonstrates creativity, quality content, and soulful user experience.';
          } else if (overallScore >= 0.5 && avgSoulId.ethics >= 0.4) {
            decision = 'review';
            reasoning = 'Moderate Soul ID scores. Shows potential but may benefit from human council review for nuanced assessment.';
          } else {
            decision = 'reject';
            reasoning = 'Low Soul ID scores indicate limited alignment with MetaWorld values of creativity, ethics, and soulful experience.';
          }

          // Store AI recommendation (we'll extend the submission table for this)
          console.log(`🧠 AI Analysis complete for ${submission.url}:`);
          console.log(`   Decision: ${decision} (${overallScore.toFixed(2)} overall)`);
          console.log(`   Soul ID: C:${avgSoulId.creativity.toFixed(2)} E:${avgSoulId.ethics.toFixed(2)} R:${avgSoulId.richness.toFixed(2)} UX:${avgSoulId.soulfulUx.toFixed(2)}`);
          console.log(`   Reasoning: ${reasoning}`);

          // For now, we'll create a curation decision record
          await prisma.curationDecision.create({
            data: {
              submissionId: submission.id,
              decision: 'AI_RECOMMEND_' + decision.toUpperCase() as any,
              reasoning,
              decidedAt: new Date()
            }
          });
        }
      }

    } catch (error) {
      console.error(`AI analysis failed for submission ${submissionId}:`, error);
    }
  }

  /**
   * Get pending submissions for council review
   */
  static async getPendingSubmissions(): Promise<SubmissionStatus[]> {
    const submissions = await prisma.submission.findMany({
      where: { status: 'PENDING' },
      include: {
        curationDecision: true
      },
      orderBy: { submittedAt: 'asc' }
    });

    return submissions.map(sub => ({
      id: sub.id,
      url: sub.url,
      domain: new URL(sub.url).hostname,
      description: sub.description || undefined,
      status: sub.status.toLowerCase() as any,
      submittedAt: sub.submittedAt,
      reviewedAt: sub.reviewedAt || undefined,
      reviewNotes: sub.reviewNotes || undefined,
      aiRecommendation: sub.curationDecision.length > 0 ? {
        decision: sub.curationDecision[0].decision.includes('APPROVE') ? 'approve' :
                  sub.curationDecision[0].decision.includes('REJECT') ? 'reject' : 'review',
        confidence: 0.8, // Placeholder
        reasoning: sub.curationDecision[0].reasoning || '',
        soulId: {
          creativity: 0.7,
          ethics: 0.8,
          richness: 0.6,
          soulfulUx: 0.7
        }
      } : undefined
    }));
  }

  /**
   * Council decision on submission
   */
  static async makeCouncilDecision(
    submissionId: string,
    decision: 'approve' | 'reject',
    reasoning: string,
    decidedBy: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      await prisma.$transaction(async (tx) => {
        // Update submission
        await tx.submission.update({
          where: { id: submissionId },
          data: {
            status: decision === 'approve' ? 'APPROVED' : 'REJECTED',
            reviewedAt: new Date(),
            reviewNotes: reasoning
          }
        });

        // Record decision
        await tx.curationDecision.create({
          data: {
            submissionId,
            decision: decision === 'approve' ? 'COUNCIL_APPROVE' : 'COUNCIL_REJECT',
            reasoning,
            decidedAt: new Date()
          }
        });

        // If approved, create galaxy
        if (decision === 'approve') {
          const submission = await tx.submission.findUnique({
            where: { id: submissionId }
          });

          if (submission) {
            await this.createGalaxyFromSubmission(submission, tx);
          }
        }
      });

      console.log(`⚖️ Council decision: ${decision} for submission ${submissionId}`);
      return { success: true };

    } catch (error) {
      console.error('Council decision error:', error);
      return { success: false, error: 'Failed to record decision' };
    }
  }

  /**
   * Create galaxy from approved submission
   */
  private static async createGalaxyFromSubmission(submission: any, tx: any): Promise<void> {
    // Re-crawl for fresh data
    const crawler = new MetaWorldCrawler();
    const result = await crawler.crawl(submission.url, {
      maxPages: 50,
      maxDepth: 4
    });

    if (result.success && result.data) {
      const domain = new URL(submission.url).hostname;

      // Calculate Soul ID
      const soulIds = result.data.nodes
        .map(node => node.soulId)
        .filter(Boolean);

      const avgSoulId = soulIds.length > 0 ? {
        creativity: soulIds.reduce((sum, s) => sum + s!.creativity, 0) / soulIds.length,
        ethics: soulIds.reduce((sum, s) => sum + s!.ethics, 0) / soulIds.length,
        richness: soulIds.reduce((sum, s) => sum + s!.richness, 0) / soulIds.length,
        soulfulUx: soulIds.reduce((sum, s) => sum + s!.soulfulUx, 0) / soulIds.length
      } : {
        creativity: 0.5,
        ethics: 0.5,
        richness: 0.5,
        soulfulUx: 0.5
      };

      await tx.galaxy.create({
        data: {
          domain,
          submissionId: submission.id,
          sitemapJson: result.data,
          soulCreativity: avgSoulId.creativity,
          soulEthics: avgSoulId.ethics,
          soulRichness: avgSoulId.richness,
          soulfulUx: avgSoulId.soulfulUx,
          soulGlyphData: { /* Generated glyph parameters */ }
        }
      });

      console.log(`🌌 Galaxy created for domain: ${domain}`);
    }
  }

  /**
   * Get all approved galaxies
   */
  static async getGalaxies(limit: number = 50): Promise<GalaxyProfile[]> {
    const galaxies = await prisma.galaxy.findMany({
      take: limit,
      orderBy: { approvedAt: 'desc' },
      include: {
        submission: true
      }
    });

    return galaxies.map(g => ({
      id: g.id,
      domain: g.domain,
      title: g.domain, // Would extract from sitemap data
      description: g.submission.description || undefined,
      soulId: {
        creativity: g.soulCreativity,
        ethics: g.soulEthics,
        richness: g.soulRichness,
        soulfulUx: g.soulfulUx
      },
      soulGlyphData: g.soulGlyphData,
      sitemapData: g.sitemapJson,
      approvedAt: g.approvedAt,
      lastUpdated: g.updatedAt,
      representativeId: g.representativeId || undefined,
      metrics: {
        totalVisits: 0, // Would track in analytics
        averageSessionTime: 0,
        lastVisitedAt: undefined
      }
    }));
  }

  /**
   * Get governance statistics
   */
  static async getGovernanceStats(): Promise<GovernanceStats> {
    const [totalGalaxies, pendingSubmissions, recentDecisions] = await Promise.all([
      prisma.galaxy.count(),
      prisma.submission.count({ where: { status: 'PENDING' } }),
      prisma.curationDecision.findMany({
        take: 10,
        orderBy: { decidedAt: 'desc' },
        include: { submission: true }
      })
    ]);

    return {
      totalGalaxies,
      pendingSubmissions,
      activeCouncilMembers: 7, // Placeholder
      recentDecisions: recentDecisions.map(d => ({
        id: d.id,
        submissionId: d.submissionId,
        decisionType: d.decision.toLowerCase().includes('approve') ? 'council_approve' :
                      d.decision.toLowerCase().includes('reject') ? 'council_reject' : 'ai_recommend',
        decidedBy: undefined, // Would need to track
        reasoning: d.reasoning || '',
        decidedAt: d.decidedAt,
        metadata: { url: d.submission.url }
      }))
    };
  }
}