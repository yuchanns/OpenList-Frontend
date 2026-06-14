import { r } from "~/utils"
import {
  MediaFeedSourceInput,
  MediaSubscriptionInput,
  PMediaDispatchResult,
  PMediaFeedSource,
  PMediaFeedSources,
  PMediaRefreshResult,
  PMediaReleases,
  PMediaSubscription,
  PMediaSubscriptions,
} from "./types"

export const listMediaFeeds = (): PMediaFeedSources =>
  r.get("/admin/media/feeds")

export const createMediaFeed = (
  input: MediaFeedSourceInput,
): PMediaFeedSource => r.post("/admin/media/feeds", input)

export const refreshMediaFeed = (id: number): PMediaRefreshResult =>
  r.post(`/admin/media/feeds/${id}/refresh`)

export const listMediaSubscriptions = (): PMediaSubscriptions =>
  r.get("/admin/media/subscriptions")

export const createMediaSubscription = (
  input: MediaSubscriptionInput,
): PMediaSubscription => r.post("/admin/media/subscriptions", input)

export const listMediaReleases = (status?: string): PMediaReleases => {
  const query = status ? `?status=${encodeURIComponent(status)}` : ""
  return r.get(`/admin/media/releases${query}`)
}

export const downloadMediaRelease = (id: number): PMediaDispatchResult =>
  r.post(`/admin/media/releases/${id}/download`)
