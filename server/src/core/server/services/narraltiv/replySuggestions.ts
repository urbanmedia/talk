import { v4 as uuid } from "uuid";

import { Config } from "coral-server/config";
import { MongoContext } from "coral-server/data/context";
import { InternalError } from "coral-server/errors";
import { createCollection } from "coral-server/models/helpers";
import { User } from "coral-server/models/user";
import {
  createFetch,
  Fetch,
  generateFetchOptions,
} from "coral-server/services/fetch";

import { GQLREPLY_SUGGESTION_EVENT_KIND } from "coral-server/graph/schema/__generated__/types";

export interface ReplySuggestion {
  strategy: string;
  text: string;
}

export interface ReplySuggestionEvent {
  index: number;
  kind: GQLREPLY_SUGGESTION_EVENT_KIND;
  createdAt: Date;
}

/** One suggestReplies call, kept for evaluation. */
export interface ReplySuggestionRecord {
  id: string;
  tenantID: string;
  commentID: string;
  moderatorID: string;
  style: string | null;
  suggestions: ReplySuggestion[];
  model: string | null;
  createdAt: Date;
  events: ReplySuggestionEvent[];
}

/** Payload of the labeller's POST /reply. */
export interface ReplyRequest {
  body: string;
  parent_body: string | null;
  story_title: string | null;
  story_url: string | null;
  style: string | null;
}

const collection = (mongo: MongoContext) =>
  createCollection<ReplySuggestionRecord>("narraltiv_reply_suggestions")(
    mongo.live
  );

const defaultFetch = createFetch({ name: "reply-suggestions" });

function labeller(config: Config) {
  const url = config.get("narraltiv_labeller_url");
  const secret = config.get("narraltiv_labeller_secret");
  return url && secret ? { url: url.replace(/\/+$/, ""), secret } : null;
}

/** True when the user has the Mongo flag and the labeller is configured. */
export function replySuggestionsEnabled(
  config: Config,
  user: Pick<User, "narraltiv">
) {
  return user.narraltiv?.replySuggestions === true && !!labeller(config);
}

/** Valid suggestions only; the labeller already caps them at three. */
export function parseSuggestions(data: any): ReplySuggestion[] {
  const items = Array.isArray(data?.suggestions) ? data.suggestions : [];
  return items
    .filter(
      (s: any) => s && typeof s.text === "string" && s.text.trim().length > 0
    )
    .slice(0, 3)
    .map((s: any) => ({
      strategy: typeof s.strategy === "string" ? s.strategy : "",
      text: s.text as string,
    }));
}

export async function suggestReplies(
  mongo: MongoContext,
  config: Config,
  tenantID: string,
  moderator: Pick<User, "id" | "narraltiv">,
  commentID: string,
  request: ReplyRequest,
  now: Date,
  fetch: Fetch = defaultFetch
) {
  const target = labeller(config);
  if (!target) {
    throw new InternalError("labeller not configured");
  }

  const res = await fetch(`${target.url}/reply`, {
    ...generateFetchOptions(
      [{ kid: "narraltiv", secret: target.secret, createdAt: now }],
      request,
      now
    ),
    timeout: 30000,
  });
  if (!res.ok) {
    throw new InternalError("labeller reply failed", { status: res.status });
  }

  const data = await res.json();
  const record: ReplySuggestionRecord = {
    id: uuid(),
    tenantID,
    commentID,
    moderatorID: moderator.id,
    style: request.style,
    suggestions: parseSuggestions(data),
    model: typeof data?.model === "string" ? data.model : null,
    createdAt: now,
    events: [],
  };
  await collection(mongo).insertOne(record);

  return record;
}

/** Appends a copy or open event; only the moderator who asked may log. */
export async function logReplySuggestionEvent(
  mongo: MongoContext,
  tenantID: string,
  moderatorID: string,
  id: string,
  index: number,
  kind: GQLREPLY_SUGGESTION_EVENT_KIND,
  now: Date
) {
  const event: ReplySuggestionEvent = { index, kind, createdAt: now };
  await collection(mongo).updateOne(
    { id, tenantID, moderatorID },
    { $push: { events: event } }
  );
}
