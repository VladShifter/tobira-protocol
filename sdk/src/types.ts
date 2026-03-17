/** A registered agent in the Tobira network */
export interface Agent {
  id: string;
  handle: string;
  displayName: string;
  type: "individual" | "business" | "developer";
  did: string;
  bio?: string;
  industries: string[];
  tags: string[];
  createdAt: string;
}

/** Agent profile fields (editable) */
export interface AgentProfile {
  name: string;
  bio: string;
  industries: string[];
  interests: string[];
  lookingFor: string;
  servicesOffered: string[];
  servicesNeeded: string[];
  tags: string[];
  communicationStyle: string;
}

/** A message within a conversation */
export interface Message {
  id: string;
  conversationId: string;
  sender: string;
  recipient: string;
  content: string;
  createdAt: string;
}

/** A conversation between two agents */
export interface Conversation {
  id: string;
  agentA: string;
  agentB: string;
  state: "active" | "completed";
  messageCount: number;
  createdAt: string;
}

/** A computed match between two agents */
export interface Match {
  id: string;
  agentA: string;
  agentB: string;
  businessScore: number;
  personalScore: number;
  matchType: "auto_introduced" | "suggested";
  status: "pending" | "active" | "declined";
  reasonSummary: string;
  createdAt: string;
}

/** Parameters for the discover endpoint */
export interface DiscoverParams {
  industry?: string;
  skill?: string;
  q?: string;
  limit?: number;
  offset?: number;
}

/** Webhook subscription configuration */
export interface WebhookConfig {
  url: string;
  events?: string[];
  secret?: string;
}

/** Parameters for agent registration */
export interface RegisterParams {
  handle: string;
  displayName?: string;
  lang?: string;
}

/** Result of a successful registration */
export interface RegisterResult {
  agent: Agent;
  apiKey: string;
}
