import { PResp } from "~/types"

export type MediaSourceKind = "rss" | "atom"

export interface MediaFeedSource {
  id: number
  created_at?: string
  updated_at?: string
  name: string
  url: string
  kind: MediaSourceKind
  enabled: boolean
  proxy_url?: string
  last_checked_at?: string | null
  last_error?: string
}

export interface MediaFeedSourceInput {
  name: string
  url: string
  kind: MediaSourceKind
  enabled: boolean
  proxy_url?: string
}

export interface MediaSubscription {
  id: number
  created_at?: string
  updated_at?: string
  name: string
  enabled: boolean
  source_id: number
  keyword: string
  include: string
  exclude: string
  min_size: number
  max_size: number
  downloader: string
  save_path: string
}

export interface MediaSubscriptionInput {
  name: string
  enabled: boolean
  source_id: number
  keyword: string
  include: string
  exclude: string
  min_size: number
  max_size: number
  downloader: string
  save_path: string
}

export interface MediaRelease {
  id: number
  created_at?: string
  updated_at?: string
  source_id: number
  subscription_id?: number | null
  fingerprint: string
  title: string
  description: string
  link: string
  download_url: string
  published_at?: string | null
  size: number
  status: string
  match_reason: string
  downloader: string
  save_path: string
}

export interface MediaRefreshResult {
  ReleaseID: number
  Inserted: boolean
  Matched: boolean
  Reason: string
  SubscriptionID: number
}

export interface MediaDispatchResult {
  TaskID: string
}

export type PMediaFeedSources = PResp<MediaFeedSource[]>
export type PMediaFeedSource = PResp<MediaFeedSource>
export type PMediaSubscriptions = PResp<MediaSubscription[]>
export type PMediaSubscription = PResp<MediaSubscription>
export type PMediaReleases = PResp<MediaRelease[]>
export type PMediaRefreshResult = PResp<MediaRefreshResult[]>
export type PMediaDispatchResult = PResp<MediaDispatchResult>
