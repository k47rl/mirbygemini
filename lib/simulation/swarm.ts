/**
 * Core Simulation Engine (Swarm Pulse) for MiroFish SaaS
 */

export interface Agent {
  id: string;
  name: string;
  type: string;
  state: any;
  memory: string[];
}

export interface SimulationConfig {
  agentCount: number;
  steps: number;
  seedData: any;
}

export class SwarmEngine {
  private agents: Agent[] = [];
  private history: any[] = [];
  private currentStep = 0;

  constructor(private config: SimulationConfig) {}

  async initialize() {
    console.log(`Initializing swarm with ${this.config.agentCount} agents...`);
    const types = ["Enterprise", "Retail", "Institutional", "Whale", "Bot"];
    
    for (let i = 0; i < this.config.agentCount; i++) {
      this.agents.push({
        id: Math.random().toString(36).substr(2, 9),
        name: `Agent ${i}`,
        type: types[Math.floor(Math.random() * types.length)],
        state: { sentiment: Math.random() > 0.5 ? 1 : -1, confidence: Math.random() },
        memory: []
      });
    }
  }

  async runStep() {
    this.currentStep++;
    
    // Simulate interaction and state change
    const aggregateSentiment = this.agents.reduce((acc, a) => acc + a.state.sentiment, 0) / this.agents.length;
    
    this.agents.forEach(agent => {
      // 30% chance to follow aggregate, 10% to inverse, 60% noise
      const rand = Math.random();
      if (rand < 0.3) agent.state.sentiment = aggregateSentiment > 0 ? 1 : -1;
      else if (rand < 0.4) agent.state.sentiment = aggregateSentiment > 0 ? -1 : 1;
      
      agent.state.confidence = Math.min(1, Math.max(0, agent.state.confidence + (Math.random() - 0.5) * 0.1));
    });

    const stepData = {
      step: this.currentStep,
      sentiment: aggregateSentiment,
      volatility: Math.random() * 0.5,
      timestamp: new Date().toISOString()
    };
    
    this.history.push(stepData);
    return stepData;
  }

  async finalize() {
    const finalSentiment = this.agents.reduce((acc, a) => acc + a.state.sentiment, 0) / this.agents.length;
    const confidence = this.agents.reduce((acc, a) => acc + a.state.confidence, 0) / this.agents.length;

    return {
      confidence: parseFloat((confidence * 100).toFixed(2)),
      trend: finalSentiment > 0 ? "Bullish" : "Bearish",
      history: this.history,
      distribution: this.agents.reduce((acc: any, a) => {
        acc[a.type] = (acc[a.type] || 0) + 1;
        return acc;
      }, {}),
      summary: `Swarm intelligence indicates a ${finalSentiment > 0 ? 'strong bullish' : 'precautionary bearish'} signal based on ${this.config.agentCount} agents.`
    };
  }
}
