# OpenList Media Frontend Admin Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the first OpenList Frontend Media management page for custom feed, subscription, release refresh, and download dispatch.

**Architecture:** Keep the feature isolated under `src/pages/manage/media/...`. Existing frontend touch points are limited to one side-menu item and English i18n keys. The page calls the backend admin API introduced in the OpenList backend branch and does not implement TMDB scraping or organizer UI yet.

**Tech Stack:** SolidJS, Hope UI, existing `r` request helper, existing `handleResp` and `notify`, TypeScript `tsc` verification.

---

## Low-Intrusion Touch Points

新增代码集中在：

- `src/pages/manage/media/...`

现有文件只修改：

- `src/pages/manage/sidemenu_items.tsx`
- `src/lang/en/manage.json`

## UI Scope

本阶段页面提供一个一级 `Media` 管理入口，页面内分为三个区域：

- Feed Sources：列出 feed，新增 feed，刷新 feed。
- Subscriptions：列出订阅，新增订阅。
- Releases：列出 release，按状态刷新查询，对 matched release 触发下载。

不做前端路由子页，不做 TMDB scraper/organizer 设置，不做文件列表右键入口。

## File Structure

- Create `src/pages/manage/media/types.ts`: Media API TypeScript types.
- Create `src/pages/manage/media/api.ts`: Media API calls.
- Create `src/pages/manage/media/Media.tsx`: Media management page.
- Modify `src/pages/manage/sidemenu_items.tsx`: add Media menu entry.
- Modify `src/lang/en/manage.json`: add menu label.

## Verification Commands

```bash
pnpm lint
pnpm build
```

---

### Task 1: Media API Module

**Files:**
- Create: `src/pages/manage/media/types.ts`
- Create: `src/pages/manage/media/api.ts`

- [ ] **Step 1: Add API types and client**

Define `MediaFeedSource`, `MediaSubscription`, `MediaRelease`, `MediaRefreshResult`, `MediaDispatchResult`, and create functions for the seven backend endpoints.

- [ ] **Step 2: Run typecheck**

```bash
pnpm lint
```

Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add src/pages/manage/media/types.ts src/pages/manage/media/api.ts
git commit -m "feat(media): add frontend api client"
```

### Task 2: Media Admin Page

**Files:**
- Create: `src/pages/manage/media/Media.tsx`

- [ ] **Step 1: Add page component**

Implement one management page with feed creation, subscription creation, feed refresh, release listing, and release download dispatch.

- [ ] **Step 2: Run typecheck**

```bash
pnpm lint
```

Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add src/pages/manage/media/Media.tsx
git commit -m "feat(media): add admin page"
```

### Task 3: Menu And I18n Entry

**Files:**
- Modify: `src/pages/manage/sidemenu_items.tsx`
- Modify: `src/lang/en/manage.json`

- [ ] **Step 1: Add Media side-menu entry**

Add a Media entry pointing to `/@manage/media` with a media-related icon and lazy component import.

- [ ] **Step 2: Add English label**

Add `manage.sidemenu.media`.

- [ ] **Step 3: Run verification**

```bash
pnpm lint
pnpm build
```

Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/pages/manage/sidemenu_items.tsx src/lang/en/manage.json
git commit -m "feat(media): add frontend menu entry"
```

### Task 4: Push Branch

**Files:**
- No new files.

- [ ] **Step 1: Check worktree status**

```bash
git status --short --branch
```

- [ ] **Step 2: Push branch**

```bash
git push -u fork feature/openlist-media
```
