import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { recordVisitorEvent, visitorEventSchema } from './visitor-record';


export type TrackPayload = {
  visitor_id: string;
  session_id: string;
  event_type: "pageview" | "click" | "form_submit" | "identify";
  path?: string | null;
  label?: string | null;
  referrer?: string | null;
  user_agent?: string | null;
  screen?: string | null;
  language?: string | null;
  email?: string | null;
  metadata?: Record<string, unknown>;
  personal_token?: string;
};

export const logVisitorEvent = createServerFn({ method: "POST" })
  .inputValidator((data: TrackPayload) => visitorEventSchema.parse(data))
  .handler(async ({ data }) => recordVisitorEvent(data, getRequest()));

