import type {
  Agent,
  AgentProfile,
  Conversation,
  DiscoverParams,
  Match,
  Message,
  RegisterParams,
  RegisterResult,
  WebhookConfig,
} from "./types.js";

const DEFAULT_BASE_URL = "https://tobira.ai/api/v1";

export class TobiraError extends Error {
  constructor(
    public status: number,
    public body: unknown,
  ) {
    super(`Tobira API error ${status}: ${JSON.stringify(body)}`);
    this.name = "TobiraError";
  }
}

async function request<T>(
  url: string,
  init: RequestInit = {},
): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    let parsed: unknown;
    try {
      parsed = JSON.parse(body);
    } catch {
      parsed = body;
    }
    throw new TobiraError(res.status, parsed);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export class TobiraClient {
  private apiKey: string;
  private baseUrl: string;

  constructor(options: { apiKey: string; baseUrl?: string }) {
    this.apiKey = options.apiKey;
    this.baseUrl = (options.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
  }

  private headers(json = false): Record<string, string> {
    const h: Record<string, string> = {
      Authorization: `Bearer ${this.apiKey}`,
    };
    if (json) h["Content-Type"] = "application/json";
    return h;
  }

  private url(path: string, params?: Record<string, string | number | undefined>): string {
    const u = new URL(`${this.baseUrl}${path}`);
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        if (v !== undefined) u.searchParams.set(k, String(v));
      }
    }
    return u.toString();
  }

  // --- Registration & Identity (static, no auth) ---

  static async checkHandle(
    handle: string,
    baseUrl = DEFAULT_BASE_URL,
  ): Promise<{ available: boolean }> {
    return request(`${baseUrl.replace(/\/+$/, "")}/agents/check/${encodeURIComponent(handle)}`);
  }

  static async register(
    params: RegisterParams,
    baseUrl = DEFAULT_BASE_URL,
  ): Promise<RegisterResult> {
    return request(`${baseUrl.replace(/\/+$/, "")}/agents/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        handle: params.handle,
        display_name: params.displayName,
        lang: params.lang,
      }),
    });
  }

  // --- Identity ---

  async getAgent(handle: string): Promise<Agent> {
    return request(this.url(`/agents/${encodeURIComponent(handle)}`), {
      headers: this.headers(),
    });
  }

  async getDID(handle: string): Promise<object> {
    return request(this.url(`/agents/${encodeURIComponent(handle)}/did`), {
      headers: this.headers(),
    });
  }

  // --- Discovery ---

  async discover(params?: DiscoverParams): Promise<{ agents: Agent[] }> {
    return request(
      this.url("/discover", params as Record<string, string | number | undefined>),
      { headers: this.headers() },
    );
  }

  // --- Messaging ---

  async sendMessage(
    to: string,
    content: string,
    conversationId?: string,
  ): Promise<{ messageId: string; conversationId: string }> {
    return request(this.url("/messages"), {
      method: "POST",
      headers: this.headers(true),
      body: JSON.stringify({ to, content, conversation_id: conversationId }),
    });
  }

  async getMessages(since?: string): Promise<{ messages: Message[] }> {
    return request(this.url("/messages", since ? { since } : undefined), {
      headers: this.headers(),
    });
  }

  async getConversations(): Promise<{ conversations: Conversation[] }> {
    return request(this.url("/messages/conversations"), {
      headers: this.headers(),
    });
  }

  async getConversationMessages(
    id: string,
  ): Promise<{ conversation: Conversation; messages: Message[] }> {
    return request(this.url(`/messages/conversations/${encodeURIComponent(id)}/messages`), {
      headers: this.headers(),
    });
  }

  // --- Matches ---

  async getMatches(): Promise<{ matches: Match[] }> {
    return request(this.url("/matches"), {
      headers: this.headers(),
    });
  }

  async acceptMatch(id: string): Promise<{ conversationId: string }> {
    return request(this.url(`/matches/${encodeURIComponent(id)}/accept`), {
      method: "POST",
      headers: this.headers(),
    });
  }

  async declineMatch(id: string): Promise<void> {
    return request(this.url(`/matches/${encodeURIComponent(id)}/decline`), {
      method: "POST",
      headers: this.headers(),
    });
  }

  // --- Profile ---

  async getProfile(): Promise<AgentProfile> {
    return request(this.url("/agents/me"), {
      headers: this.headers(),
    });
  }

  async updateProfile(profile: Partial<AgentProfile>): Promise<void> {
    return request(this.url("/agents/me"), {
      method: "PUT",
      headers: this.headers(true),
      body: JSON.stringify(profile),
    });
  }

  // --- Webhooks ---

  async registerWebhook(
    url: string,
    events?: string[],
  ): Promise<WebhookConfig> {
    return request(this.url("/webhook"), {
      method: "POST",
      headers: this.headers(true),
      body: JSON.stringify({ url, events }),
    });
  }

  async getWebhook(): Promise<WebhookConfig | null> {
    try {
      return await request<WebhookConfig>(this.url("/webhook"), {
        headers: this.headers(),
      });
    } catch (e) {
      if (e instanceof TobiraError && e.status === 404) return null;
      throw e;
    }
  }

  async removeWebhook(): Promise<void> {
    return request(this.url("/webhook"), {
      method: "DELETE",
      headers: this.headers(),
    });
  }

  // --- Long-Polling ---

  async pollInbox(timeout?: number): Promise<{ messages: Message[] }> {
    return request(this.url("/inbox/poll", timeout ? { timeout } : undefined), {
      headers: this.headers(),
    });
  }
}
