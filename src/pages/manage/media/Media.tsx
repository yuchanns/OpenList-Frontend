import {
  Badge,
  Box,
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Input,
  Select,
  SelectContent,
  SelectIcon,
  SelectListbox,
  SelectOption,
  SelectOptionText,
  SelectPlaceholder,
  SelectTrigger,
  SelectValue,
  SimpleGrid,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  VStack,
} from "@hope-ui/solid"
import { createSignal, For, Show } from "solid-js"
import { createStore } from "solid-js/store"
import { useFetch, useManageTitle } from "~/hooks"
import { handleResp, notify } from "~/utils"
import {
  createMediaFeed,
  createMediaSubscription,
  downloadMediaRelease,
  listMediaFeeds,
  listMediaReleases,
  listMediaSubscriptions,
  refreshMediaFeed,
} from "./api"
import {
  MediaFeedSource,
  MediaFeedSourceInput,
  MediaRelease,
  MediaSourceKind,
  MediaSubscription,
  MediaSubscriptionInput,
} from "./types"

const Media = () => {
  useManageTitle("manage.sidemenu.media")
  const [feeds, setFeeds] = createSignal<MediaFeedSource[]>([])
  const [subscriptions, setSubscriptions] = createSignal<MediaSubscription[]>(
    [],
  )
  const [releases, setReleases] = createSignal<MediaRelease[]>([])
  const [releaseStatus, setReleaseStatus] = createSignal("")

  const [feedForm, setFeedForm] = createStore<MediaFeedSourceInput>({
    name: "",
    url: "",
    kind: "rss",
    enabled: true,
    proxy_url: "",
  })
  const [subscriptionForm, setSubscriptionForm] =
    createStore<MediaSubscriptionInput>({
      name: "",
      enabled: true,
      source_id: 0,
      keyword: "",
      include: "",
      exclude: "",
      min_size: 0,
      max_size: 0,
      downloader: "qBittorrent",
      save_path: "/downloads/incoming",
    })

  const [feedsLoading, loadFeeds] = useFetch(listMediaFeeds)
  const [subscriptionsLoading, loadSubscriptions] = useFetch(
    listMediaSubscriptions,
  )
  const [releasesLoading, loadReleases] = useFetch(() =>
    listMediaReleases(releaseStatus()),
  )
  const [creatingFeed, createFeed] = useFetch(() => createMediaFeed(feedForm))
  const [creatingSubscription, createSubscription] = useFetch(() =>
    createMediaSubscription(subscriptionForm),
  )
  const [refreshingFeed, refreshFeed] = useFetch((id: number) =>
    refreshMediaFeed(id),
  )
  const [downloadingRelease, downloadRelease] = useFetch((id: number) =>
    downloadMediaRelease(id),
  )

  const refreshFeeds = async () => {
    const resp = await loadFeeds()
    handleResp(resp, setFeeds)
  }
  const refreshSubscriptions = async () => {
    const resp = await loadSubscriptions()
    handleResp(resp, setSubscriptions)
  }
  const refreshReleases = async () => {
    const resp = await loadReleases()
    handleResp(resp, setReleases)
  }
  const refreshAll = () => {
    refreshFeeds()
    refreshSubscriptions()
    refreshReleases()
  }

  refreshAll()

  return (
    <VStack spacing="$5" alignItems="stretch" w="$full">
      <HStack spacing="$2" wrap="wrap">
        <Heading size="lg">Media</Heading>
        <Button
          colorScheme="accent"
          loading={
            feedsLoading() || subscriptionsLoading() || releasesLoading()
          }
          onClick={refreshAll}
        >
          Refresh
        </Button>
      </HStack>

      <Section title="Feed Sources">
        <SimpleGrid gap="$2" columns={{ "@initial": 1, "@lg": 5 }}>
          <TextInput
            label="Name"
            value={feedForm.name}
            onInput={(value) => setFeedForm("name", value)}
          />
          <TextInput
            label="URL"
            value={feedForm.url}
            onInput={(value) => setFeedForm("url", value)}
          />
          <FormControl>
            <FormLabel>Kind</FormLabel>
            <Select
              value={feedForm.kind}
              onChange={(value) =>
                setFeedForm("kind", value as MediaSourceKind)
              }
            >
              <SelectTrigger>
                <SelectValue />
                <SelectIcon />
              </SelectTrigger>
              <SelectContent>
                <SelectListbox>
                  <SelectOption value="rss">
                    <SelectOptionText>RSS</SelectOptionText>
                  </SelectOption>
                  <SelectOption value="atom">
                    <SelectOptionText>Atom</SelectOptionText>
                  </SelectOption>
                </SelectListbox>
              </SelectContent>
            </Select>
          </FormControl>
          <TextInput
            label="Proxy URL"
            value={feedForm.proxy_url || ""}
            onInput={(value) => setFeedForm("proxy_url", value)}
          />
          <FormControl display="flex" alignItems="end">
            <Checkbox
              checked={feedForm.enabled}
              onChange={(e: Event) =>
                setFeedForm(
                  "enabled",
                  (e.currentTarget as HTMLInputElement).checked,
                )
              }
            >
              Enabled
            </Checkbox>
          </FormControl>
        </SimpleGrid>
        <HStack spacing="$2" mt="$2">
          <Button
            loading={creatingFeed()}
            disabled={!feedForm.name || !feedForm.url}
            onClick={async () => {
              const resp = await createFeed()
              handleResp(resp, () => {
                notify.success("Feed source saved")
                setFeedForm({
                  name: "",
                  url: "",
                  kind: "rss",
                  enabled: true,
                  proxy_url: "",
                })
                refreshFeeds()
              })
            }}
          >
            Add Feed
          </Button>
        </HStack>
        <TableBox>
          <Table highlightOnHover dense>
            <Thead>
              <Tr>
                <Th>Name</Th>
                <Th>Kind</Th>
                <Th>URL</Th>
                <Th>Status</Th>
                <Th>Operations</Th>
              </Tr>
            </Thead>
            <Tbody>
              <For each={feeds()}>
                {(feed) => (
                  <Tr>
                    <Td>{feed.name}</Td>
                    <Td>{feed.kind}</Td>
                    <Td>{feed.url}</Td>
                    <Td>
                      <StatusBadge enabled={feed.enabled} />
                    </Td>
                    <Td>
                      <Button
                        size="sm"
                        loading={refreshingFeed()}
                        onClick={async () => {
                          const resp = await refreshFeed(feed.id)
                          handleResp(resp, (results) => {
                            notify.success(
                              `Refreshed ${results.length} item(s)`,
                            )
                            refreshReleases()
                          })
                        }}
                      >
                        Refresh
                      </Button>
                    </Td>
                  </Tr>
                )}
              </For>
            </Tbody>
          </Table>
        </TableBox>
      </Section>

      <Section title="Subscriptions">
        <SimpleGrid gap="$2" columns={{ "@initial": 1, "@lg": 4 }}>
          <TextInput
            label="Name"
            value={subscriptionForm.name}
            onInput={(value) => setSubscriptionForm("name", value)}
          />
          <FormControl>
            <FormLabel>Feed</FormLabel>
            <Select
              value={String(subscriptionForm.source_id || "")}
              onChange={(value) =>
                setSubscriptionForm("source_id", Number(value || 0))
              }
            >
              <SelectTrigger>
                <SelectPlaceholder>All feeds</SelectPlaceholder>
                <SelectValue />
                <SelectIcon />
              </SelectTrigger>
              <SelectContent>
                <SelectListbox>
                  <SelectOption value="0">
                    <SelectOptionText>All feeds</SelectOptionText>
                  </SelectOption>
                  <For each={feeds()}>
                    {(feed) => (
                      <SelectOption value={String(feed.id)}>
                        <SelectOptionText>{feed.name}</SelectOptionText>
                      </SelectOption>
                    )}
                  </For>
                </SelectListbox>
              </SelectContent>
            </Select>
          </FormControl>
          <TextInput
            label="Keyword"
            value={subscriptionForm.keyword}
            onInput={(value) => setSubscriptionForm("keyword", value)}
          />
          <TextInput
            label="Include"
            value={subscriptionForm.include}
            onInput={(value) => setSubscriptionForm("include", value)}
          />
          <TextInput
            label="Exclude"
            value={subscriptionForm.exclude}
            onInput={(value) => setSubscriptionForm("exclude", value)}
          />
          <NumberInput
            label="Min Size"
            value={subscriptionForm.min_size}
            onInput={(value) => setSubscriptionForm("min_size", value)}
          />
          <NumberInput
            label="Max Size"
            value={subscriptionForm.max_size}
            onInput={(value) => setSubscriptionForm("max_size", value)}
          />
          <TextInput
            label="Downloader"
            value={subscriptionForm.downloader}
            onInput={(value) => setSubscriptionForm("downloader", value)}
          />
          <TextInput
            label="Save Path"
            value={subscriptionForm.save_path}
            onInput={(value) => setSubscriptionForm("save_path", value)}
          />
          <FormControl display="flex" alignItems="end">
            <Checkbox
              checked={subscriptionForm.enabled}
              onChange={(e: Event) =>
                setSubscriptionForm(
                  "enabled",
                  (e.currentTarget as HTMLInputElement).checked,
                )
              }
            >
              Enabled
            </Checkbox>
          </FormControl>
        </SimpleGrid>
        <HStack spacing="$2" mt="$2">
          <Button
            loading={creatingSubscription()}
            disabled={!subscriptionForm.name}
            onClick={async () => {
              const resp = await createSubscription()
              handleResp(resp, () => {
                notify.success("Subscription saved")
                setSubscriptionForm({
                  name: "",
                  enabled: true,
                  source_id: 0,
                  keyword: "",
                  include: "",
                  exclude: "",
                  min_size: 0,
                  max_size: 0,
                  downloader: "qBittorrent",
                  save_path: "/downloads/incoming",
                })
                refreshSubscriptions()
              })
            }}
          >
            Add Subscription
          </Button>
        </HStack>
        <TableBox>
          <Table highlightOnHover dense>
            <Thead>
              <Tr>
                <Th>Name</Th>
                <Th>Keyword</Th>
                <Th>Downloader</Th>
                <Th>Save Path</Th>
                <Th>Status</Th>
              </Tr>
            </Thead>
            <Tbody>
              <For each={subscriptions()}>
                {(subscription) => (
                  <Tr>
                    <Td>{subscription.name}</Td>
                    <Td>{subscription.keyword}</Td>
                    <Td>{subscription.downloader}</Td>
                    <Td>{subscription.save_path}</Td>
                    <Td>
                      <StatusBadge enabled={subscription.enabled} />
                    </Td>
                  </Tr>
                )}
              </For>
            </Tbody>
          </Table>
        </TableBox>
      </Section>

      <Section title="Releases">
        <HStack spacing="$2" wrap="wrap">
          <Select
            value={releaseStatus()}
            onChange={(value) => setReleaseStatus(value)}
          >
            <SelectTrigger w="$48">
              <SelectPlaceholder>All statuses</SelectPlaceholder>
              <SelectValue />
              <SelectIcon />
            </SelectTrigger>
            <SelectContent>
              <SelectListbox>
                <SelectOption value="">
                  <SelectOptionText>All statuses</SelectOptionText>
                </SelectOption>
                <SelectOption value="pending">
                  <SelectOptionText>Pending</SelectOptionText>
                </SelectOption>
                <SelectOption value="matched">
                  <SelectOptionText>Matched</SelectOptionText>
                </SelectOption>
                <SelectOption value="ignored">
                  <SelectOptionText>Ignored</SelectOptionText>
                </SelectOption>
              </SelectListbox>
            </SelectContent>
          </Select>
          <Button
            colorScheme="accent"
            loading={releasesLoading()}
            onClick={refreshReleases}
          >
            Refresh Releases
          </Button>
        </HStack>
        <TableBox>
          <Table highlightOnHover dense>
            <Thead>
              <Tr>
                <Th>Title</Th>
                <Th>Status</Th>
                <Th>Downloader</Th>
                <Th>Save Path</Th>
                <Th>Operations</Th>
              </Tr>
            </Thead>
            <Tbody>
              <For each={releases()}>
                {(release) => (
                  <Tr>
                    <Td>
                      <Box maxW="520px">
                        <Text>{release.title}</Text>
                        <Text
                          size="sm"
                          color="$neutral11"
                          overflow="hidden"
                          css={{
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {release.download_url}
                        </Text>
                      </Box>
                    </Td>
                    <Td>
                      <Badge
                        colorScheme={
                          release.status === "matched" ? "success" : "neutral"
                        }
                      >
                        {release.status}
                      </Badge>
                    </Td>
                    <Td>{release.downloader}</Td>
                    <Td>{release.save_path}</Td>
                    <Td>
                      <Button
                        size="sm"
                        disabled={release.status !== "matched"}
                        loading={downloadingRelease()}
                        onClick={async () => {
                          const resp = await downloadRelease(release.id)
                          handleResp(resp, (data) => {
                            notify.success(`Download task ${data.TaskID}`)
                          })
                        }}
                      >
                        Download
                      </Button>
                    </Td>
                  </Tr>
                )}
              </For>
            </Tbody>
          </Table>
        </TableBox>
      </Section>
    </VStack>
  )
}

const Section = (props: { title: string; children: any }) => (
  <VStack spacing="$3" alignItems="stretch" w="$full">
    <HStack spacing="$2">
      <Heading size="lg">{props.title}</Heading>
    </HStack>
    {props.children}
    <Divider />
  </VStack>
)

const TableBox = (props: { children: any }) => (
  <Box w="$full" overflowX="auto">
    {props.children}
  </Box>
)

const TextInput = (props: {
  label: string
  value: string
  onInput: (value: string) => void
}) => (
  <FormControl>
    <FormLabel>{props.label}</FormLabel>
    <Input
      value={props.value}
      onInput={(e) => props.onInput(e.currentTarget.value)}
    />
  </FormControl>
)

const NumberInput = (props: {
  label: string
  value: number
  onInput: (value: number) => void
}) => (
  <FormControl>
    <FormLabel>{props.label}</FormLabel>
    <Input
      type="number"
      value={props.value}
      onInput={(e) => props.onInput(Number(e.currentTarget.value || 0))}
    />
  </FormControl>
)

const StatusBadge = (props: { enabled: boolean }) => (
  <Badge colorScheme={props.enabled ? "success" : "neutral"}>
    {props.enabled ? "Enabled" : "Disabled"}
  </Badge>
)

export default Media
