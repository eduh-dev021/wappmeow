<div align="center">

# 🐾 `@eduh_dev021/wappmeow`

**WhatsApp Multi-Device Engine (Web & Android) in TypeScript / JavaScript (`CJS` + `ESM`)**
<br />
*Native Audio Stickers (`audioStickerMessage`) • Chat Themes • Media Albums • Buttons & Lists • Real-Time VoIP • Automatic Version Renewal*

[![npm version](https://img.shields.io/npm/v/@eduh_dev021/wappmeow?style=for-the-badge&logo=npm&logoColor=white&color=DC2626)](https://www.npmjs.com/package/@eduh_dev021/wappmeow)
[![npm downloads](https://img.shields.io/npm/dt/@eduh_dev021/wappmeow?style=for-the-badge&logo=npm&logoColor=white&color=EF4444)](https://www.npmjs.com/package/@eduh_dev021/wappmeow)
[![WA Web](https://img.shields.io/badge/WA_Web-2.3000.1056670190-10B981?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wppconnect.io/pt-BR/whatsapp-versions/)
[![WA Android](https://img.shields.io/badge/WA_Android-2.26.46.82-059669?style=for-the-badge&logo=android&logoColor=white)](./spec/version/version.json)
[![Node](https://img.shields.io/badge/Node-%3E%3D20.9.0-16A34A?style=for-the-badge&logo=nodedotjs&logoColor=white)](./package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-CJS_%2B_ESM-2563EB?style=for-the-badge&logo=typescript&logoColor=white)](./tsconfig.json)
[![License](https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge)](./LICENSE)

[**Installation**](#1-installation) · [**Session Stores**](#2-setting-up-the-session-store) · [**Connect (QR / Code)**](#3-connecting-to-whatsapp) · [**Sending Messages & Buttons**](#7-sending-messages-clientmessagesend--all-types) · [**Chat Themes**](#8-chat-themes--wallpapers) · [**Groups**](#11-groups--communities-clientgroup) · [**VoIP**](#18-voip-voice-calls-plugins-wam-mobile--email) · [**Migration (`zapo` & `Baileys`)**](#21-migration--full-equivalence-from-zapo-js-and-baileys-to-wappmeow)

</div>

---

### Why use `@eduh_dev021/wappmeow`?

| Feature | What you get out of the box |
| :--- | :--- |
| 🔊 **Native Audio Stickers** | `sendAudioSticker()` and `{ type: 'audio-sticker' }` (converts photo/video to 512x512 WebP + MP3/video to OGG Opus automatically, or extracts both from a single video!). |
| 🎨 **Chat Themes & Wallpapers** | `sendTheme()`, `clearTheme()`, `uploadWallpaper()` + 20 official color schemes (`WA_OFFICIAL_COLOR_SCHEMES`). |
| 🖼️ **Albums, GIFs, PTV & Buttons** | Native `sendAlbum()`, automatic `type: 'gif'`, round video notes (`ptv`), `interactiveMessage`, `listMessage`, polls and events. |
| 🔄 **Web & Android Version with Expiry** | Fetches and validates `Expiry` straight from [`wppconnect.io/pt-BR/whatsapp-versions`](https://wppconnect.io/pt-BR/whatsapp-versions/) (Web) and the Android feed (`2.YY.WW.RR`), with `405` auto-recovery on by default. |
| 🗄️ **Zero Session Corruption** | Official `createStore` with **SQLite** (single file), **Redis**, **PostgreSQL**, **MySQL**, **MongoDB** or **Memory**, supporting multiple sessions in the same database. |
| 📞 **VoIP, Channels, Meta AI & Rust** | 1:1/group voice calls (`voipPlugin`), Channel Status (`newsletter.*Status`), `wamPlugin` telemetry and native Rust crypto (`N-API` / `WASM`). |
| 🔁 **100% `zapo-js` Compatible** | Direct drop-in for `zapo-js` projects (same API and same database, no migration) + a full equivalence guide for those coming from `@whiskeysockets/baileys`. |

---

## Full Table of Contents

1. [Installation](#1-installation)
2. [Setting Up the Session Store (SQLite, Memory, Redis, Postgres, MySQL, Mongo)](#2-setting-up-the-session-store)
3. [Connecting to WhatsApp (QR Code, 8-Digit Pairing Code, Reconnection and Logout)](#3-connecting-to-whatsapp)
4. [`new WaClient(options)` Options](#4-new-waclientoptions-options)
5. [All Events (`client.on`)](#5-all-events-clienton)
6. [Reading Incoming Messages (Text, Media, Group, LID/PN, Quoted)](#6-reading-incoming-messages)
7. [Sending Messages (`client.message.send`) — All Types](#7-sending-messages-clientmessagesend--all-types)
   - [Text, Mentions, Reply (Quote), Forward and Link Preview](#71-text-mentions-reply-quote-forward-and-link-preview)
   - [Edit, Delete (Revoke), React, Pin and Keep](#72-edit-delete-revoke-react-pin-and-keep)
   - [Image, Video, GIF, Round Video Note (PTV) and View Once (`viewOnce`)](#73-image-video-gif-round-video-note-ptv-and-viewonce)
   - [Audio, Recorded Voice Note (`ptt: true`) and Document (PDF/ZIP/APK)](#74-audio-voice-note-ptt-and-document)
   - [Sticker, Sticker Pack and Album (`sendAlbum`)](#75-sticker-sticker-pack-and-album-sendalbum)
   - [Location, Contact (vCard), Polls and Events](#76-location-contact-vcard-polls-and-events)
   - [Interactive Buttons (`interactiveMessage`), Lists (`listMessage`) and Group Invite](#77-interactive-buttons-lists-and-group-invite)
8. [Chat Themes and Wallpapers (`sendTheme`, `clearTheme`, `uploadWallpaper`)](#8-chat-themes--wallpapers)
9. [Downloading Media, Manual Upload and Re-upload (`downloadBytes`, `downloadToFile`, `upload`)](#9-downloading-media-manual-upload-and-re-upload)
10. [Read Receipts (Blue Ticks) and Presence ("Typing...", "Recording audio...", Online)](#10-read-receipts-and-presence)
11. [Groups and Communities (`client.group.*` — All Methods)](#11-groups--communities-clientgroup)
12. [Chat Actions: Mute, Pin, Archive, Clear, Star and History (`client.chat.*`)](#12-chat-actions-clientchat)
13. [Profile, Photo, About (Bio), `@username` and Resolving LID/Number (`client.profile.*`)](#13-profile-photo-about-bio-username-and-resolving-lidnumber-clientprofile)
14. [Privacy and Blocking/Unblocking Contacts (`client.privacy.*`)](#14-privacy-and-blockingunblocking-contacts-clientprivacy)
15. [Status / Stories (`client.status.*`) and Broadcast Lists (`client.broadcastList.*`)](#15-status--stories-and-broadcast-lists)
16. [Channels / Newsletters and Channel Status (`client.newsletter.*`)](#16-channels--newsletters-and-channel-status-clientnewsletter)
17. [WhatsApp Business, Meta AI Bots, Signal Session Control/Quotas, `ignoreKey`, Proxy and Raw Nodes](#17-whatsapp-business-meta-ai-calls-ignorekey-proxy-and-raw-nodes)
18. [VoIP Voice Calls (`voipPlugin`), Telemetry (`wamPlugin`), Plugins (`defineWaClientPlugin`), Mobile & Email](#18-voip-voice-calls-plugins-wam-mobile--email)
19. [Media Processor (`media-utils`), Rust Accelerator (`native`), Fake Server and MCP Server](#19-media-processor-rust-accelerator-fake-server-and-mcp-server)
20. [JID Utilities, WA Web Version and Subpath Imports](#20-jid-utilities-wa-web-version-and-subpath-imports)
21. [Migration & Full Equivalence: From `zapo-js` **and** from `Baileys` to `@eduh_dev021/wappmeow`](#21-migration--full-equivalence-from-zapo-js-and-baileys-to-wappmeow)

---

## 1. Installation

```bash
# Base install
npm install @eduh_dev021/wappmeow ws pino qrcode-terminal

# Recommended for production (SQLite store + automatic thumbnails/audio + native accelerator)
npm install @eduh_dev021/wappmeow-store-sqlite \
            @eduh_dev021/wappmeow-media-utils \
            @eduh_dev021/wappmeow-native
```

Works with both **ESM (`import`)** and **CommonJS (`require`)**:

```ts
// ESM / TypeScript
import { WaClient, createStore } from '@eduh_dev021/wappmeow'

// CommonJS
const { WaClient, createStore } = require('@eduh_dev021/wappmeow')
```

---

## 2. Setting Up the Session Store

Unlike Baileys' `useMultiFileAuthState` (which corrupts JSON files under heavy concurrency), `wappmeow` uses `createStore(...)` with support for **SQLite**, **Memory**, **Redis**, **PostgreSQL**, **MySQL** or **MongoDB**, and it supports multiple sessions in the same database just by changing `sessionId`.

### Option A: Single-File SQLite (Recommended for Bots)

```ts
import { createStore } from '@eduh_dev021/wappmeow'
import { createSqliteStore } from '@eduh_dev021/wappmeow-store-sqlite'

const store = createStore({
    backends: {
        sqlite: createSqliteStore({
            path: './session/auth.sqlite',
            driver: 'auto' // uses better-sqlite3 or node:sqlite automatically
        })
    },
    providers: {
        auth: 'sqlite',
        signal: 'sqlite',
        preKey: 'sqlite',
        session: 'sqlite',
        identity: 'sqlite',
        senderKey: 'sqlite',
        appState: 'sqlite',
        privacyToken: 'sqlite',
        messages: 'sqlite', // required for retry, polls, edits and shareGroupHistory
        threads: 'sqlite',
        contacts: 'sqlite'
    }
})
```

### Option B: In-Memory Only (For Quick Tests)

```ts
import { createStore } from '@eduh_dev021/wappmeow'

const store = createStore({
    backends: {},
    providers: {
        auth: 'memory',
        signal: 'memory',
        preKey: 'memory',
        session: 'memory',
        identity: 'memory',
        senderKey: 'memory',
        appState: 'memory',
        privacyToken: 'memory',
        messages: 'memory',
        threads: 'memory',
        contacts: 'memory'
    }
})
```

### Option C: All External Databases (`Redis`, `PostgreSQL`, `MySQL`, `MongoDB`) and Mixed Stores

Just like the `zapo-js` base, you have **11 persistent domains** (`auth`, `signal`, `preKey`, `session`, `identity`, `senderKey`, `appState`, `privacyToken`, `messages`, `threads`, `contacts` — the last 3 accept `'none'` to save disk if you don't want to archive history) and **4 cache domains** (`retry`, `groupMetadata`, `deviceList`, `messageSecret` configurable in `cacheProviders`).

```ts
// 1. Redis (@eduh_dev021/wappmeow-store-redis + ioredis) — native TTL with no poller!
import { createRedisStore } from '@eduh_dev021/wappmeow-store-redis'

const redisBackend = createRedisStore({
    redis: { host: '127.0.0.1', port: 6379 },
    keyPrefix: 'wa:',
    storeTtlMs: {
        messagesMs: 30 * 24 * 60 * 60 * 1000, // expires history after 30 days
        signalMs: 90 * 24 * 60 * 60 * 1000    // sliding TTL for idle sessions
    }
})

// 2. PostgreSQL (@eduh_dev021/wappmeow-store-postgres + pg)
import { createPostgresStore } from '@eduh_dev021/wappmeow-store-postgres'

const pgBackend = createPostgresStore({
    pool: { connectionString: process.env.DATABASE_URL },
    tablePrefix: 'wa_'
})
const pgPoller = pgBackend.startCleanup('main-bot') // cleans expired caches in the background

// 3. MySQL / MariaDB (@eduh_dev021/wappmeow-store-mysql + mysql2)
import { createMysqlStore } from '@eduh_dev021/wappmeow-store-mysql'

const mysqlBackend = createMysqlStore({
    pool: { host: '127.0.0.1', user: 'root', password: '123', database: 'bot' },
    tablePrefix: 'wa_'
})
const mysqlPoller = mysqlBackend.startCleanup('main-bot')

// 4. MongoDB (@eduh_dev021/wappmeow-store-mongo + mongodb) — automatic TTL index!
import { createMongoStore } from '@eduh_dev021/wappmeow-store-mongo'

const mongoBackend = createMongoStore({
    db: { uri: 'mongodb://127.0.0.1:27017', database: 'bot' },
    collectionPrefix: 'wa_'
})

// 5. Advanced (Hybrid) example: session in Postgres + fast caches in Redis + no message archive
const hybridStore = createStore({
    backends: { pg: pgBackend, redis: redisBackend },
    providers: {
        auth: 'pg',
        signal: 'pg',
        preKey: 'pg',
        session: 'pg',
        identity: 'pg',
        senderKey: 'pg',
        appState: 'pg',
        privacyToken: 'pg',
        messages: 'none', // 'none' disables the message archive to use 0 disk
        threads: 'none',
        contacts: 'pg'
    },
    cacheProviders: {
        retry: 'redis',
        groupMetadata: 'redis',
        deviceList: 'redis',
        messageSecret: 'redis'
    }
})
```

### Sharing the Same SQLite Connection with Your Bot

```ts
import { createSqliteStore, openSqliteConnection } from '@eduh_dev021/wappmeow-store-sqlite'

const conn = await openSqliteConnection({
    path: './app.sqlite',
    sessionId: 'shared',
    pragmas: { journal_mode: 'WAL', synchronous: 'NORMAL' }
})
const store = createStore({
    backends: { sqlite: createSqliteStore({ connection: conn }) },
    providers: {
        auth: 'sqlite', signal: 'sqlite', senderKey: 'sqlite', appState: 'sqlite', privacyToken: 'sqlite'
    }
})
```

---

## 3. Connecting to WhatsApp

### QR Code Connection + Automatic Reconnection

> **Important:** Register the events (`client.on(...)`) **before** calling `client.connect()`.

```ts
import qrcode from 'qrcode-terminal'
import { WaClient, createStore, createPinoLogger } from '@eduh_dev021/wappmeow'
import { createSqliteStore } from '@eduh_dev021/wappmeow-store-sqlite'
import { createMediaProcessor } from '@eduh_dev021/wappmeow-media-utils'

const logger = await createPinoLogger({ level: 'info', pretty: true })

const store = createStore({
    backends: { sqlite: createSqliteStore({ path: './session/bot.sqlite' }) },
    providers: {
        auth: 'sqlite',
        signal: 'sqlite',
        preKey: 'sqlite',
        session: 'sqlite',
        identity: 'sqlite',
        senderKey: 'sqlite',
        appState: 'sqlite',
        privacyToken: 'sqlite',
        messages: 'sqlite',
        threads: 'sqlite',
        contacts: 'sqlite'
    }
})

const client = new WaClient(
    {
        store,
        sessionId: 'main-bot',
        deviceBrowser: 'Chrome',
        deviceOsDisplayName: 'Windows',
        markOnlineOnConnect: true,
        media: {
            processor: createMediaProcessor() // generates thumbnails, duration and audio waveform on its own
        }
    },
    logger
)

// Renders the QR Code in the terminal
client.on('auth_qr', ({ qr }) => {
    qrcode.generate(qr, { small: true })
})

client.on('auth_paired', ({ credentials }) => {
    console.log('Paired successfully! JID:', credentials.meJid, 'LID:', credentials.meLid)
})

// Watches the connection and reconnects if it drops (unless the phone logged you out)
client.on('connection', ({ status, reason, isLogout }) => {
    console.log('Connection:', status, '| Reason:', reason)
    if (status === 'close' && !isLogout && reason !== 'client_disconnected') {
        setTimeout(() => {
            client.connect().catch((err) => console.error('Reconnect error:', err))
        }, 3000)
    }
})

await client.connect()
```

### Connecting via 8-Digit Pairing Code

Fire `client.connect()` without `await` (it only resolves after pairing), wait for the `auth_pairing_required` event, then call `client.auth.requestPairingCode(...)`:

```ts
// 1. Starts the handshake in parallel
void client.connect()

// 2. Waits for the server to unlock the pairing screen
await new Promise<void>((resolve) => client.once('auth_pairing_required', () => resolve()))

// 3. Requests the code (digits only, with country code + area code + number)
const code = await client.auth.requestPairingCode(
    '559774004582', // bot's number
    true,           // send a push notification to the phone (optional, default true)
    'EDUH2026'      // custom 8-character code (optional)
)

console.log('Enter this on your WhatsApp:', code.match(/.{1,4}/g)?.join('-'))
```

### Connection and Session Control Methods

```ts
// Returns { connected, registered, hasQr, hasPairingCode }
const state = client.getState()

// Returns current credentials ({ meJid, meLid, meDisplayName, ... }) or null
const creds = client.getCredentials()

// Returns the clock offset between your machine and Meta (ms)
const skewMs = client.getClockSkewMs()

// Closes the socket without wiping the saved session (you can call connect() later)
await client.disconnect()

// Performs an official logout on the WhatsApp server and clears the session data
await client.logout()

// Clears only the local credentials without sending a logout IQ (force a fresh QR)
await client.auth.clearStoredCredentials()
```

---

## 4. `new WaClient(options)` Options

| Option | Type | Description |
| :--- | :--- | :--- |
| `store` | `WaStore` | **Required.** Instance created with `createStore(...)`. |
| `sessionId` | `string` | **Required.** Session name in the database (e.g. `'main'`, `'client_01'`). |
| `deviceBrowser` | `string` | Browser shown under *Linked Devices* (e.g. `'Chrome'`, `'Ubuntu'`, `'Mac OS'`). |
| `deviceOsDisplayName` | `string` | OS name shown on the phone (e.g. `'Windows'`, `'Linux'`, `'macOS'`). |
| `version` | `string \| (() => string \| Promise<string>)` | WA Web version (`2.3000.x`) or Android (`2.YY.WW.RR`), or an async function run at connect time. |
| `autoFetchLatestVersion` | `boolean` | If `true`, fetches the latest valid version from `wppconnect.io/pt-BR/whatsapp-versions/` (Web) or the Android feed before connecting. *(Even when omitted, it updates automatically if the `WA_VERSION_EXPIRES_AT` / `WA_MOBILE_VERSION_EXPIRES_AT` validity has already expired!)* |
| `markOnlineOnConnect` | `boolean` | If `true`, goes Online when connecting; if `false`, keeps the primary phone's status. |
| `recoverFromClientTooOld` | `boolean` | **On by default (`true`).** If WhatsApp refuses with `405 / client_too_old`, fetches the valid version (Web or Android) and reconnects on its own. |
| `history` | `{ enabled?: boolean; requireFullSync?: boolean }` | Controls receiving the initial history when pairing. |
| `media` | `{ processor?: WaMediaProcessor }` | Automatic processor for thumbnails, video/audio duration and PTT voice normalization. |
| `linkPreview` | `{ enabled?: boolean; fetcher?: WaLinkPreviewFetcher }` | Enables/customizes automatic link previews in text messages. |
| `addons` | `{ persistAllSecrets?: boolean }` | Persists the `messageSecret` of every message to decrypt future edits/reactions. |
| `proxy` | `WaClientProxyOptions` | Separate proxy for WebSocket (`ws`), upload (`mediaUpload`) and download (`mediaDownload`). |
| `connectTimeoutMs` | `number` | Timeout for opening the WebSocket connection (default `15000`). |
| `iqTimeoutMs` | `number` | Default timeout for IQ queries (default `20000`). |
| `nodeQueryTimeoutMs` | `number` | General timeout for XMPP node queries. |
| `keepAliveIntervalMs` | `number` | Keep-alive ping interval for the connection. |
| `messageAckTimeoutMs` | `number` | Max time waiting for an ACK when sending a message. |
| `messageMaxAttempts` | `number` | Automatic resend attempts if the ACK times out. |
| `writeBehind` | `WaWriteBehindOptions` | Batches database writes for maximum performance under floods. |

---

## 5. All Events (`client.on`)

Every event comes with full automatic typing:

| Event | When It Fires / What It Delivers |
| :--- | :--- |
| `auth_qr` | `{ qr, ttlMs }` — New QR Code generated for scanning. |
| `auth_pairing_required` | `{ forceManual }` — Handshake ready to call `client.auth.requestPairingCode(...)`. |
| `auth_pairing_code` | `{ code }` — Pairing code issued. |
| `auth_paired` | `{ credentials }` — Device paired successfully (`meJid`, `meLid`). |
| `auth_passkey_required` | `{ hasSigner }` — The account required Passkey/WebAuthn confirmation. |
| `connection` | `{ status: 'open' \| 'close' \| 'connecting', reason, code, isLogout, isNewLogin }`. |
| `message` | `WaIncomingMessageEvent` — New incoming message (DM, group, status or channel). |
| `message_send` | `{ to, id, message }` — Every message sent by this client. |
| `message_addon` | Encrypted reactions, poll votes (`poll_vote`), event responses (`event_response`), edits. |
| `message_protocol` | Incoming protocol messages (deleted/revoked messages, ephemeral mode, chat themes, pins). |
| `message_unavailable` | Message that couldn't be delivered directly and entered the primary phone's rescue queue. |
| `message_bot_chunk` | Real-time streaming chunks of Meta AI (`@bot`) responses. |
| `receipt` | `{ status: 'delivered' \| 'read' \| 'played' \| 'inactive', messageIds, participantJid, ... }`. |
| `presence` | `{ chatJid, type: 'available' \| 'unavailable', lastSeen, groupOnlineCount }`. |
| `chatstate` | `{ chatJid, participantJid, state: 'composing' \| 'recording' \| 'paused', media }`. |
| `group` | Real-time group events: join, leave, ban, promote, demote, name, description, approval, subgroups. |
| `call` | `{ callId, callCreatorJid, callerPnJid, groupJid, isVideo, type, callerPushName, ... }` — Voice/video calls. |
| `newsletter` | Channel events (metadata change, role, deletion, mute). |
| `newsletter_message_update` | Reaction and vote counter updates on channel messages. |
| `privacy` | Privacy settings change synced from another device. |
| `blocklist` | Blocklist updated (`{ jids, entries }`). |
| `picture` | User or group profile picture changed/removed. |
| `business` | Business profile updated. |
| `own_username` | `{ kind: 'set' \| 'delete' \| 'modify', username }` — Your `@username` changed. |
| `mutation` | App-State mutation received (chat muted, pinned, archived, read, message starred). |
| `mutation_send` | App-State mutation triggered by this client. |
| `history_sync_chunk` | Historical message bundle synced from the primary device. |
| `group_history_bundle` | Group history bundle received when joining a group with shared history. |
| `offline_resume` | Reconnection summary after processing the offline message queue. |
| `offline_thread_metadata` | Metadata and unread counters of chats in the offline resume. |
| `stream_failure` | Critical failure reported by the Meta stream. |
| `stanza_error` | `<error>` node received from the server. |

---

## 6. Reading Incoming Messages

Use the native `unwrapMessage`, `getContentType` and `getContextInfo` utilities to automatically unwrap ephemeral messages (`ephemeralMessage`), view-once (`viewOnceMessageV2`), documents with captions, Lottie/audio stickers and spoilers:

```ts
import { unwrapMessage, getContentType, getContextInfo } from '@eduh_dev021/wappmeow'

client.on('message', async (ev) => {
    // Key data (ready-to-use identifiers!)
    const chatJid = ev.key.remoteJid          // chat JID (@s.whatsapp.net, @lid, @g.us, @newsletter)
    const messageId = ev.key.id               // message ID
    const fromMe = ev.key.fromMe              // true if sent by the bot itself
    const isGroup = ev.key.isGroup            // true if it's a group (@g.us)
    const isNewsletter = ev.key.isNewsletter   // true if it's a channel (@newsletter)
    const isBroadcast = ev.key.isBroadcast    // true if it's status@broadcast / a list
    const pushName = ev.pushName ?? 'User'    // display name of the sender

    // Who actually sent it (in groups it's participant; in DMs it's remoteJid)
    // Tip: participantAlt / remoteJidAlt give you the @s.whatsapp.net number when the chat uses @lid!
    const senderJid = isGroup ? (ev.key.participant ?? '') : chatJid
    const senderPn = isGroup
        ? (ev.key.participantAlt ?? ev.key.participant)
        : (ev.key.remoteJidAlt ?? chatJid)

    if (!ev.message || fromMe) return

    // Strips envelopes (viewOnce, ephemeral, spoiler, documentWithCaption, etc.)
    const msg = unwrapMessage(ev.message)
    const type = getContentType(msg) // 'conversation' | 'extendedTextMessage' | 'imageMessage' | 'videoMessage' | ...

    // Extracts text or caption from any media type
    const body =
        msg.conversation ??
        msg.extendedTextMessage?.text ??
        msg.imageMessage?.caption ??
        msg.videoMessage?.caption ??
        msg.documentMessage?.caption ??
        msg.buttonsResponseMessage?.selectedButtonId ??
        msg.listResponseMessage?.singleSelectReply?.selectedRowId ??
        msg.templateButtonReplyMessage?.selectedId ??
        ''

    // Extracts reply info (quoted message) and mentions
    const ctx = getContextInfo(msg)
    const quotedMsg = ctx?.quotedMessage      // Proto.IMessage of the quoted message
    const quotedId = ctx?.stanzaId            // ID of the quoted message
    const quotedSender = ctx?.participant     // Author of the quoted message
    const mentionedJids = ctx?.mentionedJid ?? []

    console.log(`[${type}] ${pushName} (${senderPn}): ${body}`)
})
```

### Reading Poll Votes, Encrypted Reactions and Event Responses (`message_addon`)

```ts
client.on('message_addon', (addon) => {
    console.log('Addon kind:', addon.kind) // 'poll_vote' | 'reaction' | 'event_response' | 'edit' | ...
    console.dir(addon, { depth: null })
})
```

---

## 7. Sending Messages (`client.message.send`) — All Types

`client.message.send(to, content, options?)` accepts a bare number (`'559774004582'`), a user JID (`'...@s.whatsapp.net'`), a LID (`'...@lid'`), a group (`'...@g.us'`) or a channel (`'...@newsletter'`).

### 7.0 Scheduled Messages (new in 1.15.0 — zapo-js 1.14.0 + whatsmeow + Baileys)

```ts
// Send scheduled (Unix seconds). The result carries schedule.revealKeyId for cancelling
const r = await client.message.send(chatJid, {
    type: 'text', text: 'Happy birthday! 🎂'
}, { scheduleAt: Math.floor(Date.now() / 1000) + 86400 })
const revealKeyId = r.schedule!.revealKeyId

// Cancel
await client.message.send(chatJid, { type: 'unschedule', target: r.key, revealKeyId })

// Receiving: the sealed message arrives early; the metadata carries the reveal key
client.on('message', (ev) => {
    if (ev.scheduled) {
        const opened = decryptConditionalRevealMessage(
            ev.message?.conditionalRevealMessage, ev.scheduled.revealKey)
        console.log('scheduled for', new Date(ev.scheduled.scheduledTimestampSeconds * 1000), opened)
    }
})
// When the sender scheduled on their phone, the key arrives via MEX:
client.on('mex_notification', (ev) => {
    if (ev.kind === 'scheduled_message_reveal') {
        // ev.revealKey + ev.revealKeyId + ev.scheduledTimestampSeconds
    }
})
```

### 7.1 Text, Mentions, Reply (Quote), Forward and Link Preview

```ts
// 1. Plain text (direct string shortcut)
await client.message.send(chatJid, 'Hello, world!')

// 2. Reply to an incoming message (pass the `ev` event or `ev.key` in `quote`)
await client.message.send(chatJid, 'Replying to your message!', {
    quote: ev
})

// 3. Mention users in a group
await client.message.send(groupJid, {
    type: 'text',
    text: 'Attention @559774004582 and @5511999999999!'
}, {
    mentions: ['559774004582@s.whatsapp.net', '5511999999999@s.whatsapp.net'],
    quote: ev
})

// 4. Forward a message (with the "Forwarded" or "Frequently forwarded" label)
await client.message.send(targetJid, ev.message!, {
    forward: true // or { score: 999 } for "Frequently forwarded"
})

// 5. Text with a custom Link Preview (or linkPreview: false to disable)
await client.message.send(chatJid, {
    type: 'text',
    text: 'Check out the docs: https://npmjs.com/package/@eduh_dev021/wappmeow',
    linkPreview: {
        url: 'https://npmjs.com/package/@eduh_dev021/wappmeow',
        title: '@eduh_dev021/wappmeow',
        description: 'Complete WhatsApp Web library in TypeScript'
    }
})
```

### 7.2 Edit, Delete (Revoke), React, Pin and Keep

```ts
// 1. Send and then EDIT your own message
const sent = await client.message.send(chatJid, 'Text with a typo')
await client.message.send(chatJid, 'Corrected text!', {
    editKey: { id: sent.id }
})

// 2. Delete a message for everyone (works for the bot's messages, or members' if the bot is admin!)
await client.message.send(chatJid, {
    type: 'revoke',
    target: ev // pass the whole `ev` event or `{ remoteJid, id, fromMe, participant }`
})

// 3. React to a message with an emoji
await client.message.send(chatJid, {
    type: 'reaction',
    emoji: '🩸',
    target: ev
})

// 4. Remove the reaction (just send an empty emoji '')
await client.message.send(chatJid, {
    type: 'reaction',
    emoji: '',
    target: ev
})

// 5. Pin a message to the top of the chat / group (24h = 86400, 7d = 604800, 30d = 2592000)
await client.message.send(chatJid, {
    type: 'pin',
    target: ev,
    durationSecs: 604_800 // 7 days
})

// 6. Unpin a message
await client.message.send(chatJid, {
    type: 'unpin',
    target: ev
})

// 7. Keep / Unkeep a message in an ephemeral chat
await client.message.send(chatJid, {
    type: 'keep', // or 'unkeep'
    target: ev
})
```

### 7.3 Image, Video, GIF, Round Video Note (PTV) and `viewOnce`

The `media` field accepts **`Uint8Array` / `Buffer`**, a **file path (`string`)** or a **`Readable` stream**:

```ts
import { readFile } from 'node:fs/promises'
import { createReadStream } from 'node:fs'

// 1. Image (by file path, Buffer or Stream)
await client.message.send(chatJid, {
    type: 'image',
    media: './files/photo.jpg', // or await readFile('./photo.jpg') or createReadStream('./photo.jpg')
    mimetype: 'image/jpeg',
    caption: 'Photo caption 📍'
}, { quote: ev })

// 2. View-Once Image or Video
await client.message.send(chatJid, {
    type: 'image',
    media: './files/secret.jpg',
    mimetype: 'image/jpeg',
    caption: 'Opens only once!'
}, { viewOnce: true })

// 3. MP4 Video
await client.message.send(chatJid, {
    type: 'video',
    media: './files/clip.mp4',
    mimetype: 'video/mp4',
    caption: 'Full video'
})

// 4. Animated GIF (MP4 played as a soundless looping GIF in WhatsApp)
await client.message.send(chatJid, {
    type: 'gif',
    media: './files/animation.mp4',
    mimetype: 'video/mp4',
    caption: 'Native GIF!'
})

// 5. Round Video Note / Instant Video Note (PTV)
await client.message.send(chatJid, {
    type: 'ptv',
    media: './files/bubble.mp4',
    mimetype: 'video/mp4'
})
```

### 7.4 Audio, Voice Note (`ptt`) and Document

```ts
// 1. Regular audio (a music file)
await client.message.send(chatJid, {
    type: 'audio',
    media: './files/song.mp3',
    mimetype: 'audio/mpeg',
    ptt: false
})

// 2. Voice Note ("recorded live" with sound waves)
// Tip: with `createMediaProcessor()` configured on the WaClient, it converts any MP3/WAV to Opus OGG and generates the waveform on its own!
await client.message.send(chatJid, {
    type: 'audio',
    media: './files/voice.ogg',
    mimetype: 'audio/ogg; codecs=opus',
    ptt: true
})

// 3. Document (PDF, ZIP, XLSX, APK, etc.)
await client.message.send(chatJid, {
    type: 'document',
    media: './files/report.pdf',
    mimetype: 'application/pdf',
    fileName: 'Report-2026.pdf',
    caption: 'The PDF is attached.'
})
```

### 7.5 Sticker, Sticker Pack and Album (`sendAlbum`)

```ts
// 1. Static or animated sticker (.webp) — detects animation automatically!
await client.message.send(chatJid, {
    type: 'sticker',
    media: './files/sticker.webp',
    mimetype: 'image/webp'
})

// 2. Complete installable Sticker Pack delivered straight in the chat ('sticker-pack')
await client.message.send(chatJid, {
    type: 'sticker-pack',
    stickerPackId: 'pack-akame-01',
    name: 'Pack Akame 🩸',
    publisher: 'Eduardo Develop',
    trayIcon: {
        media: './stickers/icon.png',
        fileName: 'tray.png'
    },
    coverThumbnail: './stickers/cover.jpg',
    stickers: [
        { media: './stickers/01.webp', fileName: '01.webp', emojis: ['🔥', '🩸'] },
        { media: './stickers/02.webp', fileName: '02.webp', emojis: ['😎'], isAnimated: true }
    ]
})

// 3. Native Audio Sticker (audioStickerMessage — field 134 + StickerMessage.audioMessage field 26)
// • Animated sticker: up to 15s with automatic progressive compression guaranteed <= 1 MB!
// • Embedded audio: up to 10 minutes (600s) by default (or unlimited passing `maxAudioSeconds: 0`)!

// Case A: Pass a single video with sound -> extracts the OGG/Opus audio + generates the animated WebP <= 1 MB in parallel!
await client.message.sendAudioSticker(chatJid, {
    media: './videos/meme-with-sound.mp4' // or Buffer, Stream, or the received video `ev` event itself!
}, { quote: ev })

// Case B: Photo/Video/Sticker + a whole song (e.g. a 4~10 minute MP3 from YouTube or a quoted audio event!)
await client.message.sendAudioSticker(chatJid, {
    media: imageOrStickerEvent,      // auto-compresses to 512x512 WebP <= 1 MB (up to 15s if animated)
    audio: mp3BufferOrAudioEvent,    // plays up to 10 minutes by default (pass `maxAudioSeconds: 0` for no limit!)
    crop: false                      // `true` crops the central 512x512 square; `false` keeps the transparent border
}, { quote: ev })

// Case C: Straight through client.message.send(...) or with WebP + OGG/Opus already prepared (0 external processes!)
await client.message.send(chatJid, {
    type: 'audio-sticker',
    media: stickerWebpBytes,
    audio: audioOggOpusBytes
})

// Case D: Receive, detect and download an Audio Sticker (WebP + OGG/Opus separated!)
import { isAudioStickerMessage, extractAudioSticker } from '@eduh_dev021/wappmeow'

if (isAudioStickerMessage(ev)) {
    const { stickerBytes, audioBytes, isAnimated, seconds } = await client.message.downloadAudioSticker(ev)
    console.log('Sound sticker received! Animated:', isAnimated, 'Seconds:', seconds)
}

// 4. Native Media Album (groups several photos, videos and GIFs into a single grid bubble!)
const albumResult = await client.message.sendAlbum(chatJid, [
    { type: 'image', media: './photos/1.jpg', mimetype: 'image/jpeg', caption: 'Event photos' },
    { type: 'image', media: './photos/2.jpg', mimetype: 'image/jpeg' },
    { type: 'video', media: './photos/3.mp4', mimetype: 'video/mp4' },
    { type: 'gif',   media: './photos/4.mp4', mimetype: 'video/mp4' }
], {
    quote: ev,
    delayMs: 120 // optional interval between each album item
})
```

### 7.6 Location, Contact (vCard), Polls and Events

```ts
// 1. Fixed Location
await client.message.send(chatJid, {
    locationMessage: {
        degreesLatitude: -5.8091,
        degreesLongitude: -61.3003,
        name: 'Manicoré - AM',
        address: 'Amazonas, Brazil'
    }
})

// 2. Single Contact (vCard)
const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:Eduardo Develop',
    'TEL;type=CELL;type=VOICE;waid=559774004582:+55 97 7400-4582',
    'END:VCARD'
].join('\n')

await client.message.send(chatJid, {
    contactMessage: {
        displayName: 'Eduardo Develop',
        vcard
    }
})

// 3. List with Multiple Contacts (contactsArrayMessage)
await client.message.send(chatJid, {
    contactsArrayMessage: {
        displayName: 'Support Team',
        contacts: [
            { displayName: 'Eduardo Develop', vcard }
        ]
    }
})

// 4. Create a Poll
const pollSent = await client.message.send(chatJid, {
    type: 'poll',
    name: 'Which feature do you prefer?',
    options: ['Chat Themes', 'Media Albums', 'Channel Status'],
    selectableCount: 1,         // 1 = single choice; >1 or 0 = multiple choice
    allowAddOption: true,       // optional: lets users add options
    hideParticipantName: false  // optional: anonymous vote when true
})

// 5. Vote on a Poll by encryption code
await client.message.send(chatJid, {
    type: 'poll-vote',
    poll: {
        id: pollId,
        fromMe: false,
        participant: authorInGroupJid, // groups only
        authorJid: originalAuthorJid,
        messageSecret: pollMessageSecret32Bytes
    },
    selectedOptionNames: ['Chat Themes']
})

// 6. Add a new option to an existing poll
await client.message.send(chatJid, {
    type: 'poll-add-option',
    poll: {
        id: pollSent.id,
        fromMe: true,
        authorJid: myJid,
        messageSecret: pollMessageSecret32Bytes
    },
    optionName: 'Sticker Packs'
})

// 7. Create a Group / Chat Event
await client.message.send(groupJid, {
    type: 'event',
    name: 'Staff Meeting',
    description: 'Weekly project alignment',
    startTime: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now (Unix seconds)
    endTime: Math.floor(Date.now() / 1000) + 7200,
    extraGuestsAllowed: true,
    hasReminder: true,
    reminderOffsetSec: 1800, // reminder 30 min before
    location: {
        latitude: -5.8091,
        longitude: -61.3003,
        name: 'Main Room'
    }
})

// 8. Respond to an Event ('going' | 'not_going' | 'maybe')
await client.message.send(groupJid, {
    type: 'event-response',
    event: {
        id: eventMsgId,
        fromMe: false,
        participant: creatorInGroupJid,
        authorJid: creatorJid,
        messageSecret: eventSecret32Bytes
    },
    response: 'going',
    extraGuestCount: 1
})
```

### 7.6b Location Request, Offer Button and Admin Reports (new in 1.15.0 — Baileys 7.3.0)

```ts
// 1. Ask the contact for their location ("share location" bubble)
await client.message.send(chatJid, { type: 'location-request' })

// 2. Offer button with countdown (WhatsApp native offer button):
const { applyLimitedTimeOfferToButtonParams } = await import('@eduh_dev021/wappmeow')
const paramsJson = applyLimitedTimeOfferToButtonParams(undefined, {
    text: '-20% today only', url: 'https://shop.example/offer',
    copyCode: 'MIAU20', expirationTimeMs: Date.now() + 6 * 3600 * 1000
})
await client.message.send(chatJid, {
    interactiveMessage: {
        nativeFlowMessage: {
            buttons: [{ name: 'cta_copy', buttonParamsJson: paramsJson }]
        }
    }
})

// 3. Message reports to the group admins
await client.group.setAdminReports(groupJid, true)          // lets members report
await client.group.reportMessageToAdmins(groupJid, 'MSG_ID') // report a message
const reports = await client.group.getAdminReports(groupJid) // [{ messageId, reporters: [{ jid, timestamp }] }]
```

### 7.7 Interactive Buttons, Lists and Group Invite

`wappmeow` automatically detects the extra binary nodes (`interactive`, `list`, etc.) when you pass `interactiveMessage` or `listMessage`:

```ts
// 1. Modern Interactive Buttons (Native Flow: Quick Reply, Copy Code, Open URL and Single-Select List)
await client.message.send(chatJid, {
    interactiveMessage: {
        header: {
            title: '🩸 CENTRAL PANEL',
            hasMediaAttachment: false
        },
        body: {
            text: 'Choose one of the actions below:'
        },
        footer: {
            text: 'Powered by @eduh_dev021/wappmeow'
        },
        nativeFlowMessage: {
            buttons: [
                {
                    name: 'quick_reply',
                    buttonParamsJson: JSON.stringify({
                        display_text: '📍 Full Menu',
                        id: '[menu'
                    })
                },
                {
                    name: 'cta_copy',
                    buttonParamsJson: JSON.stringify({
                        display_text: 'Copy PIX / Key',
                        copy_code: 'example-key-123'
                    })
                },
                {
                    name: 'cta_url',
                    buttonParamsJson: JSON.stringify({
                        display_text: 'See on NPM',
                        url: 'https://www.npmjs.com/package/@eduh_dev021/wappmeow'
                    })
                },
                {
                    name: 'single_select',
                    buttonParamsJson: JSON.stringify({
                        title: 'Open Categories',
                        sections: [
                            {
                                title: 'Main Commands',
                                rows: [
                                    { header: 'Admin', title: 'Manage Group', description: 'Ban, promote, link', id: '[adm' },
                                    { header: 'Visual', title: 'Change Theme', description: 'Applies a chat theme', id: '[theme' }
                                ]
                            }
                        ]
                    })
                }
            ]
        }
    }
})

// 2. Classic List (listMessage)
await client.message.send(chatJid, {
    listMessage: {
        title: 'Options Menu',
        description: 'Select an item from the list',
        buttonText: 'View Options',
        footerText: 'Eduardo Develop',
        listType: 1, // SINGLE_SELECT
        sections: [
            {
                title: 'General',
                rows: [
                    { title: 'Ping', description: 'Test latency', rowId: '[ping' },
                    { title: 'Support', description: 'Talk to the owner', rowId: '[owner' }
                ]
            }
        ]
    }
})

// 3. Group Invite Card (groupInviteMessage)
await client.message.send(userJid, {
    groupInviteMessage: {
        groupJid: '120363000000000000@g.us',
        inviteCode: 'AbCdEfGhIjKlMnOp',
        inviteExpiration: Math.floor(Date.now() / 1000) + 86400 * 3,
        groupName: 'Official Group',
        caption: 'Join our group!'
    }
})
```

---

## 8. Chat Themes and Wallpapers

Exclusive to `@eduh_dev021/wappmeow`: changes the bubble colors and chat wallpaper (DM or Group `@g.us`) for every participant.

### All Theme Methods

```ts
import {
    WA_OFFICIAL_COLOR_SCHEMES,
    WA_THEME_PALETTES,
    WA_STOCK_WALLPAPER_IDS
} from '@eduh_dev021/wappmeow'

// 1. Send a Custom HD Wallpaper + Bubble Color
await client.message.sendTheme(chatJid, {
    colorSchemeId: 'Red@Minimal',     // or 'red', 'pink', 'royal-blue', 'purple', 'emerald', 'green', 'blue'
    media: './wallpapers/akame.jpg',  // Buffer/Uint8Array, file path or Readable stream
    dimLevel: 20                      // dimming from 0 to 100% (or 0.0 to 1.0)
})

// 2. Use one of the 10 ready-made Solid Palettes (no image upload needed!)
// Options: 'CRIMSON_DARK' | 'CYBERPUNK' | 'DRACULA' | 'SAKURA' | 'MIDNIGHT' | 'OCEAN' | 'LAVENDER' | 'AMBER' | 'FOREST' | 'MONOCHROME'
await client.message.sendTheme(chatJid, {
    palette: 'CRIMSON_DARK'
})

// 3. Custom Solid Hex Color (Light Mode + Dark Mode + Doodle Scribbles)
await client.message.sendTheme(chatJid, {
    colorSchemeId: 'Royal-Blue@Minimal',
    solidColor: {
        light: '#0284C7',
        dark: '#082F49',
        doodleLight: '#7DD3FC',
        doodleDark: '#0369A1',
        isDoodleEnabled: true
    }
})

// 4. Built-in Official WhatsApp Wallpaper ('wallpaper_1' through 'wallpaper_6')
await client.message.sendTheme(chatJid, {
    colorSchemeId: 'Emerald@Tonal@Minimal',
    stockImage: { id: 'wallpaper_3', dimLevel: 15 }
})

// 5. Animated Wallpaper (Baileys parity: animatedWallpaperId + dimLevel)
await client.message.sendTheme(chatJid, {
    colorSchemeId: 'Pink@Minimal',
    animatedImage: { id: 'animated_1', dimLevel: 0.4 }
})

// 6. Classic WhatsApp Default Wallpaper with optional doodle toggle
await client.message.sendTheme(chatJid, {
    colorSchemeId: 'Emerald@Minimal',
    defaultWallpaper: { isDoodleEnabled: true }
})

// 7. Upload the Wallpaper once and reuse it across several chats with no re-upload
const wallpaper = await client.message.uploadWallpaper('./wallpapers/default.jpg')
await client.message.sendTheme(group1Jid, { colorSchemeId: 'Pink@Minimal', customImage: wallpaper })
await client.message.sendTheme(group2Jid, { colorSchemeId: 'Red@Minimal', customImage: wallpaper })

// 8. Reset the chat back to WhatsApp's original default theme
await client.message.clearTheme(chatJid)
```

### Official `colorSchemeId` List (`WA_OFFICIAL_COLOR_SCHEMES`)

- `'Default-Blue@Minimal'` (shortcut: `'blue'`)
- `'Default-Blue@Tonal@Minimal'` (shortcut: `'default-blue@tonal'`)
- `'Emerald@Minimal'` (shortcut: `'emerald'`)
- `'Emerald@Tonal@Minimal'` (shortcut: `'emerald@tonal'`)
- `'Pink@Minimal'` (shortcut: `'pink'`)
- `'Red@Minimal'` (shortcut: `'red'`)
- `'Royal-Blue@Minimal'` (shortcut: `'royal-blue'`)
- `'Tyrian-Purple@Minimal'` (shortcut: `'purple'` or `'tyrian-purple'`)
- `'WhatsApp-Green@Minimal'` (shortcut: `'green'`)

---

## 9. Downloading Media, Manual Upload and Re-upload

Works with images, videos, GIFs, audio/PTT, documents, stickers, PTV and histories.

```ts
import { downloadMediaMessage } from '@eduh_dev021/wappmeow'

// 1. Download straight to a Uint8Array / Buffer in memory
const bytes = await client.message.downloadBytes(ev) // accepts the `ev` event or a `Proto.IMessage` (e.g. quotedMsg!)
const buffer = Buffer.from(bytes)

// Download media from a quoted (replied-to) message!
const quoted = getContextInfo(unwrapMessage(ev.message!))?.quotedMessage
if (quoted) {
    const quotedBytes = await client.message.downloadBytes(quoted)
}

// 2. Save straight to disk without spending RAM (streaming)
await client.message.downloadToFile(ev, './downloads/file.mp4')

// 3. Get the decrypted Readable stream
const stream = await client.message.download(ev, {
    maxBytes: 50 * 1024 * 1024, // optional safety limit (50 MB)
    timeoutMs: 60_000
})

// 4. Standalone download without needing the WaClient instance
const standaloneStream = await downloadMediaMessage(ev)

// 5. Ask the sender's phone to re-send media expired on the CDN (404 / 410)
const reupload = await client.message.requestMediaReupload(ev)

// 6. Manual early upload to the WhatsApp CDN (returns url, directPath, mediaKey, hashes)
const uploaded = await client.message.upload('./files/video.mp4', {
    type: 'video', // 'image' | 'video' | 'audio' | 'document' | 'sticker' | 'gif' | 'ptt' | 'ptv' | 'chat-wallpaper-image'
    mimetype: 'video/mp4'
})
```

---

## 10. Read Receipts and Presence

> **Note:** Delivery (`'delivery'`) is already acknowledged automatically by the library. Use `sendReceipt` when you want to mark messages as **read (`'read'`)** or audios as **played (`'played'`)**.

```ts
// 1. Mark a message (or list of messages) as READ (blue double ticks)
await client.message.sendReceipt(ev, { type: 'read' })

// Or by passing JID + IDs manually:
await client.message.sendReceipt(chatJid, [ev.key.id], {
    type: 'read', // 'read' | 'read-self' | 'played' | 'inactive'
    participant: ev.key.participant // required for group messages
})

// 2. Set the bot's global presence ('available' = Online | 'unavailable' = Offline)
await client.presence.send('available')
await client.presence.send('unavailable')

// 3. Show "Typing...", "Recording audio..." or stop in the chat
await client.presence.sendChatstate(chatJid, { state: 'composing' })                  // Typing...
await client.presence.sendChatstate(chatJid, { state: 'recording', media: 'audio' })  // Recording audio...
await client.presence.sendChatstate(chatJid, { state: 'paused' })                     // Stopped typing

// 4. Subscribe to a contact's Online / Last Seen updates (fires the `presence` event)
await client.presence.subscribe(userJid)
```

---

## 11. Groups and Communities (`client.group.*`)

All **32 methods** for group and community management:

### Group Queries and Creation

```ts
// 1. Fetch a group's full metadata (name, description, owner, admins, participants, LIDs, settings)
const meta = await client.group.queryGroupMetadata(groupJid)
console.log(meta.subject, meta.participants.length, meta.addressingMode)

// 2. List every group the bot participates in
const allGroups = await client.group.queryAllGroups()

// 3. Create a new group
const newGroup = await client.group.createGroup(
    'Group Name',
    ['559774004582@s.whatsapp.net', '5511999999999@s.whatsapp.net'],
    { description: 'Initial group description' }
)
```

### Editing Name, Description, Photo and Group Settings

```ts
import { readFile } from 'node:fs/promises'

// Change the group name (subject)
await client.group.setSubject(groupJid, 'New Group Name 🩸')

// Change or remove the group description (pass null to clear)
await client.group.setDescription(groupJid, 'Updated group rules!', meta.descId)

// Change or remove the group PHOTO (uses client.profile, passing groupJid as the 2nd argument!)
await client.profile.setProfilePicture(await readFile('./group-logo.jpg'), groupJid)
await client.profile.deleteProfilePicture(groupJid)

// Lock group (admins only can send) / Open group (everyone can send)
await client.group.setSetting(groupJid, 'announcement', true)  // lock group
await client.group.setSetting(groupJid, 'announcement', false) // open group

// Lock group info (only admins can edit name/photo/description)
await client.group.setSetting(groupJid, 'locked', true)  // admins only
await client.group.setSetting(groupJid, 'locked', false) // everyone can edit

// Enable / disable admin approval for new members
await client.group.setSetting(groupJid, 'membership_approval_mode', true)

// Set who can add members ('all_member_add' | 'admin_add')
await client.group.setMemberAddMode(groupJid, 'all_member_add')

// Set who can edit the group info link
await client.group.setMemberLinkMode(groupJid, 'admin_link')

// Set who can share the recent message history with newcomers
await client.group.setMemberShareGroupHistoryMode(groupJid, 'all_member_share')

// Restrict frequently forwarded messages
await client.group.setSetting(groupJid, 'no_frequently_forwarded', true)

// Ephemeral messages in the group (0 = off | 86400 = 24h | 604800 = 7d | 7776000 = 90d)
await client.group.setEphemeralDuration(groupJid, 86_400)
```

### Members: Add, Ban, Promote, Demote and Leave

```ts
// Add members
await client.group.addParticipants(groupJid, ['5511999999999@s.whatsapp.net'])

// Remove / ban members
await client.group.removeParticipants(groupJid, ['5511999999999@s.whatsapp.net'])

// Promote to Admin
await client.group.promoteParticipants(groupJid, ['5511999999999@s.whatsapp.net'])

// Demote Admin back to regular member
await client.group.demoteParticipants(groupJid, ['5511999999999@s.whatsapp.net'])

// Leave one or more groups
await client.group.leaveGroup([groupJid])
```

### Invite Links and Pending Join Requests

```ts
// Get the link code (https://chat.whatsapp.com/<code>)
const code = await client.group.queryInviteCode(groupJid)
console.log(`https://chat.whatsapp.com/${code}`)

// Reset / revoke the group's current link (generates a new one)
const { code: newCode } = await client.group.revokeInvite(groupJid)

// Inspect a group's info by link code BEFORE joining
const info = await client.group.queryGroupInviteInfo('AbCdEfGhIjKlMnOp')

// Join a group via link code (returns status: 'joined' | 'pending')
const entry = await client.group.joinGroupViaLink('AbCdEfGhIjKlMnOp')

// List pending join requests for the group
const pending = await client.group.queryMembershipApprovalRequests(groupJid)

// Approve or reject join requests
await client.group.approveMembershipRequests(groupJid, pending.map((p) => p.jid))
await client.group.rejectMembershipRequests(groupJid, ['5511999999999@s.whatsapp.net'])
await client.group.cancelMembershipRequests(groupJid, ['5511999999999@s.whatsapp.net'])

// Share the group's recent history with newly arrived members
await client.message.shareGroupHistory(groupJid, {
    toJids: ['5511999999999@s.whatsapp.net'],
    count: 50
})
```

### Communities (`Community`)

```ts
// Create a Community
const community = await client.group.createCommunity('Official Community', {
    description: 'Group hub',
    membershipApprovalMode: 'open',
    allowNonAdminSubGroupCreation: false,
    createGeneralChat: true
})

// Link and unlink existing groups in the Community
await client.group.linkSubGroups(community.jid, [groupJid])
await client.group.unlinkSubGroups(community.jid, [groupJid], { removeOrphanedMembers: false })

// List all subgroups and the Community's announcement group
const subgroups = await client.group.fetchSubGroups(community.jid)

// List participants of linked groups, join a subgroup, transfer ownership or deactivate
const communityMembers = await client.group.queryLinkedGroupsParticipants(community.jid)
await client.group.joinLinkedGroup(community.jid, subgroupJid)
await client.group.transferCommunityOwnership(community.jid, newOwnerJid)
await client.group.deactivateCommunity(community.jid)
```

---

## 12. Chat Actions (`client.chat.*`)

Syncs chat-list actions across every device connected to the account:

```ts
// 1. Mute a chat (e.g. for 8 hours) and Unmute
await client.chat.setChatMute(chatJid, true, Date.now() + 8 * 60 * 60 * 1000)
await client.chat.setChatMute(chatJid, false)

// 2. Pin / Unpin a chat at the top of WhatsApp
await client.chat.setChatPin(chatJid, true)
await client.chat.setChatPin(chatJid, false)

// 3. Archive / Unarchive a chat
await client.chat.setChatArchive(chatJid, true)
await client.chat.setChatArchive(chatJid, false)

// 4. Mark an entire chat as Read or Unread
await client.chat.setChatRead(chatJid, true)
await client.chat.setChatRead(chatJid, false)

// 5. Lock / Unlock a chat (Chat Lock)
await client.chat.setChatLock(chatJid, true)

// 6. Star / Unstar a message
await client.chat.setMessageStar(
    { chatJid, id: ev.key.id, fromMe: ev.key.fromMe, participantJid: ev.key.participant },
    true
)

// 7. Delete a message FOR ME ONLY
await client.chat.deleteMessageForMe(
    { chatJid, id: ev.key.id, fromMe: ev.key.fromMe, participantJid: ev.key.participant },
    { deleteMedia: true }
)

// 8. Clear all messages from a chat (keeping the chat in the list)
await client.chat.clearChat(chatJid, { deleteStarred: false, deleteMedia: true })

// 9. Delete an entire chat
await client.chat.deleteChat(chatJid, { deleteMedia: true })

// 10. Ask the primary phone for more old messages (they arrive in the `history_sync_chunk` event)
await client.message.requestHistorySync({
    chatJid,
    count: 50,
    oldestMsgId: ev.key.id,
    oldestMsgFromMe: ev.key.fromMe,
    oldestMsgTimestampMs: (ev.timestampSeconds ?? 0) * 1000
})
```

---

## 13. Profile, Photo, About, `@username` and Resolving LID/Number (`client.profile.*`)

```ts
import { readFile } from 'node:fs/promises'

// 1. Change your own display name (Push Name)
await client.profile.setPushName('Akame Bot 🩸')

// 2. Read and change your own About / Bio
await client.profile.setStatus('Online 24h | Powered by wappmeow')
const bio = await client.profile.getAboutStatus('559774004582@s.whatsapp.net')

// 3. Get a profile photo URL ('image' = high resolution | 'preview' = thumbnail)
const pic = await client.profile.getProfilePicture('559774004582@s.whatsapp.net', 'image')
console.log('Photo URL:', pic.url)

// 4. Change or remove your own profile photo
await client.profile.setProfilePicture(await readFile('./avatar.jpg'))
await client.profile.deleteProfilePicture()

// 5. Look up profiles / WhatsApp existence and convert Numbers to LIDs
const profiles = await client.profile.getProfiles([
    '559774004582@s.whatsapp.net',
    '5511999999999@s.whatsapp.net'
])
const lids = await client.profile.getLidsByPhoneNumbers(['559774004582', '5511999999999'])

// 6. Set the default ephemeral-message duration for new chats (0, 86400, 604800, 7776000)
await client.profile.setDisappearingMode(86_400)
const modes = await client.profile.getDisappearingMode(['559774004582@s.whatsapp.net'])

// 7. Temporary About with Emoji (the modern profile Text Status)
await client.profile.setTextStatus({ text: 'Coding', emoji: '💻', expirationSeconds: 86_400 })
const textStatuses = await client.profile.getTextStatuses(['559774004582@s.whatsapp.net'])

// 8. Manage your WhatsApp @username
const available = await client.profile.checkUsernameAvailability('eduardo_dev')
await client.profile.setUsername({ username: 'eduardo_dev' })
await client.profile.setUsernameKey('1234') // username protection PIN
const myUser = await client.profile.getOwnUsername()
const found = await client.profile.resolveUsername({ username: 'eduardo_dev' })
await client.profile.deleteUsername()
```

---

## 14. Privacy and Blocking/Unblocking Contacts (`client.privacy.*`)

```ts
// 1. Block and unblock a user (accepts a bare number, @s.whatsapp.net or @lid!)
await client.privacy.blockUser('5511999999999@s.whatsapp.net')
await client.privacy.unblockUser('5511999999999@s.whatsapp.net')

// 2. List all blocked contacts
const blocked = await client.privacy.getBlocklist()
console.log('Total blocked:', blocked.jids.length)

// 3. Read all current privacy settings
const priv = await client.privacy.getPrivacySettings()

// 4. Change privacy settings
// Categories: 'last' (last seen), 'online', 'profile' (photo), 'status' (about), 'groupadd', 'readreceipts', 'calladd', 'messages'
await client.privacy.setPrivacySetting('last', 'contacts')          // 'all' | 'contacts' | 'contact_blacklist' | 'none'
await client.privacy.setPrivacySetting('online', 'match_last_seen') // 'all' | 'match_last_seen'
await client.privacy.setPrivacySetting('profile', 'all')
await client.privacy.setPrivacySetting('readreceipts', 'all')        // 'all' | 'none'
await client.privacy.setPrivacySetting('calladd', 'known')           // silence calls from strangers

// 5. Manage exceptions ("My contacts, except...")
await client.privacy.setDisallowedList('profile', {
    add: ['5511888888888@s.whatsapp.net'],
    remove: []
})
const exceptions = await client.privacy.getDisallowedList('profile')
```

---

## 15. Status / Stories and Broadcast Lists

```ts
// 1. Post a Photo, Video or Text to Status (Stories) for your contact list
const postedStatus = await client.status.send({
    content: {
        type: 'image',
        media: './files/story.jpg',
        mimetype: 'image/jpeg',
        caption: 'Good morning! 🔥'
    },
    recipients: ['559774004582@s.whatsapp.net', '5511999999999@s.whatsapp.net']
})

// 2. Delete (Revoke) a posted Status
await client.status.revokeStatus({
    messageId: postedStatus.id,
    recipients: ['559774004582@s.whatsapp.net', '5511999999999@s.whatsapp.net']
})

// 3. Configure your Status privacy and mute someone's Status
await client.status.setPrivacy({ mode: 'contacts' }) // 'contacts' | 'allow_list' | 'deny_list'
await client.status.setUserMuted('5511999999999@s.whatsapp.net', true)

// 4. Broadcast Lists (WhatsApp Business accounts)
await client.broadcastList.setList({
    id: '1710000000@broadcast',
    listName: 'VIP Clients',
    participants: [{ lidJid: '90310831034422@lid', pnJid: '559774004582@s.whatsapp.net' }]
})
await client.broadcastList.send({
    listJid: '1710000000@broadcast',
    recipients: ['559774004582@s.whatsapp.net'],
    content: 'Exclusive promotion!'
})
```

---

## 16. Channels / Newsletters and Channel Status (`client.newsletter.*`)

Full WhatsApp Channels support (`@newsletter`) + **Channel Status, exclusive to `wappmeow`**:

```ts
import { readFile } from 'node:fs/promises'

// 1. Create, Update and Delete a Channel
const channel = await client.newsletter.create({
    name: 'Official Channel',
    description: 'News and updates',
    picture: await readFile('./channel-cover.jpg')
})
await client.newsletter.update(channel.jid, { description: 'New description!' })
// await client.newsletter.delete(channel.jid)

// 2. Fetch channel data (by JID or link code https://whatsapp.com/channel/<code>)
const info = await client.newsletter.fetch(channel.jid)
const inviteInfo = await client.newsletter.fetchByInvite('0029VaAbCdEfGhIjKl')
const subscribed = await client.newsletter.listSubscribed()

// 3. Follow, Unfollow and Mute a Channel
await client.newsletter.follow(channel.jid)
await client.newsletter.mute({ newsletterJid: channel.jid, mute: true })
await client.newsletter.unfollow(channel.jid)

// 4. Send Messages, Photos, Videos and GIFs to the Channel
const post = await client.newsletter.send(channel.jid, {
    type: 'image',
    media: './post.jpg',
    mimetype: 'image/jpeg',
    caption: 'New post in the channel!'
})

// 5. Edit, React to and Delete a Channel Message
await client.newsletter.editMessage(channel.jid, post.id, 'Updated channel text!')
await client.newsletter.react({
    newsletterJid: channel.jid,
    parentMessageServerId: 125, // serverId of the channel message
    reactionCode: '🔥'
})
await client.newsletter.revoke({
    newsletterJid: channel.jid,
    originalMessageId: post.id
})

// 6. CHANNEL STATUS (Exclusive to @eduh_dev021/wappmeow!)
// Palettes: 'default' | 'white-red' | 'white-blue' | 'white-green' | 'white-purple' | 'white-pink' | 'black-yellow' | 'black-green' | 'black-blue' | 'white-black'
// Fonts: 'system' | 'system-bold' | 'fb-script' | 'morningbreeze-regular' | 'calistoga-regular' | 'exo2-extrabold' | 'courierprime-bold'
const st = await client.newsletter.sendStatus(channel.jid, {
    text: 'Colored status right in the Channel!',
    palette: 'white-red',
    font: 'calistoga-regular'
})

// Channel Status with Photo, Video or GIF
await client.newsletter.sendStatus(channel.jid, {
    media: { type: 'image', media: './channel-status.jpg', mimetype: 'image/jpeg', caption: 'Check this out!' }
})

// React to, fetch and delete Channel Status
if (st.serverId) {
    await client.newsletter.reactStatus({
        newsletterJid: channel.jid,
        parentServerId: st.serverId,
        reactionCode: '❤️'
    })
}
const statusList = await client.newsletter.fetchStatuses({ newsletterJid: channel.jid, count: 20 })
await client.newsletter.revokeStatus({ newsletterJid: channel.jid, statusId: st.id })

// 7. Search the Global Directory, Followers and Channel Administration
const search = await client.newsletter.searchDirectory({ query: 'technology', limit: 10 })
const followers = await client.newsletter.fetchFollowers(channel.jid)
const adminInvite = await client.newsletter.createAdminInvite({ newsletterJid: channel.jid, userJid: '559774004582@s.whatsapp.net' })
```

---

## 17. WhatsApp Business, Meta AI, Calls, `ignoreKey`, Proxy and Raw Nodes

### WhatsApp Business Profile (`client.business.*`)

```ts
// Read any account's business profile and verified name
const bizProfiles = await client.business.getBusinessProfile(['5511999999999@s.whatsapp.net'])
const verifiedName = await client.business.getVerifiedName('5511999999999@s.whatsapp.net')

// Edit your own business profile (WhatsApp Business accounts only)
await client.business.editBusinessProfile({
    address: 'Downtown, Manicoré - AM',
    description: 'Automated Customer Service',
    email: 'contact@company.com',
    websites: ['https://company.com']
})
await client.business.updateCoverPhoto('./store-cover.jpg')
```

### Meta AI and Bots (`client.bot.*`)

```ts
const bots = await client.bot.listBots()
const botProfile = await client.bot.getBotProfile('13135550002@s.whatsapp.net')

// Sends a prompt to Meta AI (streaming responses arrive in the `message_bot_chunk` event)
await client.bot.sendPrompt('13135550002@s.whatsapp.net', 'Explain TypeScript to me in 3 lines')
```

### Voice and Video Calls (`call` + `@eduh_dev021/wappmeow-voip`)

```ts
// Detect who is calling the bot
client.on('call', async (call) => {
    console.log(`Incoming call from ${call.callerPnJid ?? call.callCreatorJid} | Video: ${call.isVideo}`)
    // To answer/reject/place VoIP calls with real-time Opus audio, install @eduh_dev021/wappmeow-voip
})
```

### Filtering / Ignoring Spammers or Groups at the Door (`client.ignoreKey`)

Drops unwanted stanzas at the entrance before your handlers burn any CPU (and ACKs the server so it stops redelivering):

```ts
// Ignore everything from a specific JID
const stopIgnoring = client.ignoreKey({ remoteJid: '5511000000000@s.whatsapp.net' })

// Ignore using a custom function (e.g. ignore video calls)
client.ignoreKey((ctx) => ctx.kind === 'call')

// To remove the filter later:
stopIgnoring()
```

### Sending and Querying Raw XMPP Nodes (`client.lowlevel.*`)

Ideal if you want to build a custom IQ or binary node like Baileys' `sock.query` / `sock.sendNode`:

```ts
// Send a node without waiting for a response
await client.lowlevel.sendNode({
    tag: 'presence',
    attrs: { type: 'available' }
})

// Send an IQ and await the server's response
const responseNode = await client.lowlevel.query({
    tag: 'iq',
    attrs: { to: 's.whatsapp.net', type: 'get', xmlns: 'w:p' },
    content: [{ tag: 'ping', attrs: {} }]
})

// Intercept any custom XMPP tag arriving from the server
const removeHandler = client.lowlevel.registerIncomingHandler({
    tag: 'notification',
    handler: async (node) => {
        console.log('Raw notification:', node.attrs)
        return false // false = let the WaClient's normal flow keep processing too
    }
})
```

### Using a Proxy (WebSocket + CDN Upload/Download)

```ts
import { HttpsProxyAgent } from 'https-proxy-agent'

const agent = new HttpsProxyAgent('http://user:password@127.0.0.1:8080')

const client = new WaClient({
    store,
    sessionId: 'proxy-bot',
    proxy: {
        ws: agent,
        mediaUpload: agent,
        mediaDownload: agent
    }
})
```

### Advanced Signal Session Control, Restrictions (Timelock) and New-Chat Quota (`zapo` Core)

```ts
// 1. Force a Signal key resync with a contact (useful after session/identity failures)
await client.message.syncSignalSession('5511999999999@s.whatsapp.net', {
    force: true,
    reasonIdentity: true
})

// 2. Check whether the account hit a Reachout Timelock (temporary block on messaging new numbers)
const timelock = await client.message.getReachoutTimelock()
console.log('Timelock active?', timelock.isActive, 'Ends at:', timelock.enforcementEndsAt)

// 3. Check the remaining quota for opening chats with strangers (Message Capping)
const quota = await client.message.getNewChatMessageCapping()
console.log(`Used: ${quota.usedQuota} / Total: ${quota.totalQuota}`)

// 4. Manually retry decrypting an addon (vote/reaction) or AI chunk after the parent message syncs
await client.message.tryDecryptAddon(ev)
await client.bot.tryDecryptChunk(ev)

// 5. Manually sync and flush pending App-State mutations
const syncRes = await client.chat.sync()
await client.chat.flushMutations()
```

---

## 18. VoIP Voice Calls, Plugins, WAM, Mobile and Email

The entire `zapo-js` plugin architecture works natively in `@eduh_dev021/wappmeow` (it even accepts `@eduh_dev021/wappmeow-*` or `@zapo-js/*` plugins).

### Placing, Answering and Rejecting Real-Time Voice Calls (`@eduh_dev021/wappmeow-voip`)

```bash
npm install @eduh_dev021/wappmeow-voip libmlow-wasm-fork @roamhq/wrtc
```

```ts
import { WaClient } from '@eduh_dev021/wappmeow'
import { voipPlugin, EndCallReason } from '@eduh_dev021/wappmeow-voip'

const client = new WaClient({
    store,
    sessionId: 'voice-bot',
    plugins: [voipPlugin({ maxConcurrentCalls: 2 })]
})

// 1. Incoming call: answer, reject or listen to the received audio in 16kHz PCM
client.on('voip_call_incoming', async (call) => {
    console.log('Incoming call from:', call.peerJid, 'ID:', call.callId)
    await client.voip.acceptCall(call.callId)
    // Or reject right away:
    // await client.voip.rejectCall(call.callId)
})

// Receive audio frames of the other person speaking (Float32Array @ 16kHz mono every 60ms)
client.on('voip_call_inbound_audio', ({ call, pcm }) => {
    // feed pcm to Whisper / STT / recording
})

// 2. Call someone and play an MP3/WAV file in the call (requires ffmpeg on PATH)
const callId = await client.voip.startCall({
    peerJid: '559774004582@s.whatsapp.net'
})
await client.voip.loadAudio(callId, './audio/welcome.mp3')

client.on('voip_call_outbound_audio_finished', async (call) => {
    await client.voip.endCall(call.callId, EndCallReason.UserEnded)
})

// 3. Inject live audio (TTS / real-time conversational AI)
client.voip.setExternalAudioMode(callId, true)
const bufferedMs = client.voip.feedLiveAudio(callId, float32PcmChunk)

// 4. Start a GROUP voice call
const groupCallId = await client.voip.startCall({
    groupJid: '120363000000000000@g.us',
    participants: [{ jid: '90310831034422@lid' }]
})
await client.voip.leaveCall(groupCallId)
```

### Anti-Fingerprinting Telemetry (`@eduh_dev021/wappmeow-wam`)

Sends the same `w:stats` metric batches (WAM/Falco) as the official WhatsApp Web, keeping the connection indistinguishable from a real browser:

```ts
import { wamPlugin } from '@eduh_dev021/wappmeow-wam'

const client = new WaClient({
    store,
    sessionId: 'stealth-bot',
    plugins: [wamPlugin({ syntheticUi: true })]
})
```

### Creating Your Own Plugin (`defineWaClientPlugin`)

```ts
import { defineWaClientPlugin } from '@eduh_dev021/wappmeow'

const myPlugin = defineWaClientPlugin({
    name: 'auto-ping',
    install(ctx) {
        // runs on connect; returns an optional dispose() and methods exposed on the client
        return {
            expose: {
                ping: (jid: string) => ctx.client.message.send(jid, 'pong!')
            }
        }
    }
})

const client = new WaClient({ store, sessionId: 'main', plugins: [myPlugin] })
await client.ping('559774004582@s.whatsapp.net')
```

### Mobile Primary Coordinators (`client.mobile.*` and `client.email.*`)

When connected as a mobile primary device (`mobileTransport`):

```ts
// Pair / manage companion devices (WhatsApp Web / Desktop) linked to the primary account
await client.mobile.linkCompanion(browserQrString)
await client.mobile.linkCompanionByCode(eightDigitCode)
const devices = await client.mobile.listCompanions()
await client.mobile.revokeCompanion(deviceJid)
await client.mobile.revokeAllCompanions()

// Link and verify the account email (Mobile Primary exclusive)
const emailStatus = await client.email.getStatus()
await client.email.setEmail('your@email.com')
await client.email.requestVerificationCode({ method: 'email' })
await client.email.verifyCode('123456')
await client.email.confirm()
```

---

## 19. Media Processor, Rust Accelerator, Fake Server and MCP Server

### `@eduh_dev021/wappmeow-media-utils` (`createMediaProcessor`)

Generates JPEG/PNG thumbnails (`sharp`), extracts width/height/duration (`ffprobe`), computes the 64 bars of an audio waveform and automatically converts voice notes to 16kHz mono Opus (`ffmpeg`):

```ts
import { createMediaProcessor } from '@eduh_dev021/wappmeow-media-utils'

const processor = createMediaProcessor({
    ffmpegPath: 'ffmpeg',     // optional (uses the system PATH by default)
    ffprobePath: 'ffprobe',   // optional
    imageThumbMaxEdge: 100,   // max thumbnail size in px
    imageThumbQuality: 75,    // JPEG quality (1..100)
    waveformPoints: 64        // visual bars on the PTT voice note
})
```

> If `file-type` is installed, you don't even need to pass `mimetype` when sending media — the `processor` detects it on its own!

### `@eduh_dev021/wappmeow-native` (Rust NAPI / WASM Cryptographic Accelerator)

Automatically accelerates `X25519` ECDH and `XEdDSA` signatures as soon as it's installed (accepts `@eduh_dev021/wappmeow-native` or `@zapo-js/native` without changing a single line of code).

Optional environment variables (compatible with both the `WAPPMEOW_*` and `ZAPO_*` prefixes):

| Variable | Values | Effect |
| :--- | :--- | :--- |
| `WAPPMEOW_NATIVE_BACKEND` (or `ZAPO_NATIVE_BACKEND`) | `auto` (default), `napi`, `wasm`, `js`, `off` | Picks between the native NAPI addon, WebAssembly or pure JS |
| `WAPPMEOW_X25519_FORCE_JS` | `1` | Forces the X25519 curve in `node:crypto`/JS |
| `WAPPMEOW_XEDDSA_FORCE_JS` | `1` | Forces XEdDSA signing in JS |

### `@eduh_dev021/wappmeow-fake-server` and `@eduh_dev021/wappmeow-mcp-server`

- **`@eduh_dev021/wappmeow-fake-server`**: In-memory fake WhatsApp Web server (with real Noise handshake and binary XMPP) to run your bot's automated tests without a chip or internet.
- **`@eduh_dev021/wappmeow-mcp-server`**: Development MCP (Model Context Protocol) server to connect Claude Code / Cursor straight to multiple `WaClient` sessions.

---

## 20. JID Utilities, WA Web Version and Subpath Imports

```ts
import {
    // JID utilities
    isGroupJid,            // true if it ends in @g.us
    isUserJid,             // true if it ends in @s.whatsapp.net
    isLidJid,              // true if it ends in @lid
    isNewsletterJid,       // true if it ends in @newsletter
    isBroadcastJid,        // true if it's a list/status broadcast
    isStatusBroadcastJid,  // true if it's 'status@broadcast'
    isBotJid,              // true if it's a Meta AI bot (@bot / 1313555...)
    isHostedDeviceJid,     // true if it's a Cloud/Hosted device
    toUserJid,             // '559774004582:12@s.whatsapp.net' -> '559774004582@s.whatsapp.net'
    normalizeDeviceJid,    // normalizes a JID keeping ':device'
    normalizeRecipientJid, // '559774004582' -> '559774004582@s.whatsapp.net'
    parsePhoneJid,         // extracts and validates a numeric phone JID
    parseJidFull,          // returns { user, server, device, ... }
    splitJid,              // quickly splits user and server
    isOwnAccountJid,       // checks whether a JID (PN or LID) belongs to the bot itself

    // Message & Official Version utilities with expiry (Web + Android)
    unwrapMessage,         // unwraps viewOnce, ephemeral, spoiler, lottie/audio sticker
    getContentType,        // returns 'conversation' | 'imageMessage' | 'extendedTextMessage' | ...
    getContextInfo,        // returns contextInfo (quotedMessage, mentionedJid, forwardingScore)
    resolveMediaPayload,   // extracts directPath, mediaKey and hashes from any media message
    WA_VERSION,                 // embedded WA Web version ('2.3000.1056670190')
    WA_VERSION_EXPIRES_AT,      // WA Web version ISO validity ('2027-02-01T11:30:34.773Z')
    WA_MOBILE_VERSION,          // embedded WhatsApp Android version ('2.26.46.82')
    WA_MOBILE_VERSION_EXPIRES_AT, // Android version ISO validity ('2027-01-29T00:00:00.000Z')
    fetchLatestWaWebVersion,    // fetches from wppconnect.io/pt-BR/whatsapp-versions/ validating expiry!
    fetchWaWebVersionHistory,   // full version history + release date and validity
    fetchLatestWaMobileVersion, // fetches the 4-part Android version (2.YY.WW.RR) + 60-day validity
    isWaVersionExpired,         // checks whether an ISO expiresAt has already expired
    // Native Audio Sticker utilities (audioStickerMessage)
    isAudioStickerMessage,      // true if the message/event is a sound sticker
    extractAudioSticker,        // extracts { stickerMessage, audioMessage, isAnimated, seconds }
    buildAudioStickerMessage,   // builds the Proto.IMessage (field 134 + field 26 + messageSecret)
    toStickerAudio,             // converts MP3/M4A/WAV/MP4 -> OGG/Opus 48kHz (supports 10+ minutes!)
    toWebpSticker,              // converts and compresses PNG/JPG/GIF/MP4 -> 512x512 WebP <= 1 MB (up to 15s animated)
    detectWebpMetadata,         // reads width/height/isAnimated/firstFrameLength in pure TS
    parseOggOpusDurationSeconds,// reads the exact duration of an OGG/Opus in pure TS
    ConsoleLogger,
    createPinoLogger,
    createNoopLogger,
    proto,                 // complete compiled WAProto namespace
    delay                  // await delay(1000)
} from '@eduh_dev021/wappmeow'

// Fetch the WA Web version + validity straight from https://wppconnect.io/pt-BR/whatsapp-versions/
const webVer = await fetchLatestWaWebVersion()
// -> { version: '2.3000.1056670190', rawVersion: '2.3000.1056670190-alpha', releasedAt: '...', expiresAt: '2027-02-01T11:30:34.773Z', isExpired: false, source: 'wppconnect' }

// Fetch the WhatsApp Android version (4 parts) + 60-day validity
const androidVer = await fetchLatestWaMobileVersion()
// -> { version: '2.26.46.82', parts: [2, 26, 46, 82], releasedAt: '2026-11-30T00:00:00.000Z', expiresAt: '2027-01-29T00:00:00.000Z', isExpired: false, source: 'apkpure' }
```

### All Exported Subpaths (`package.json#exports`)

Just like in `zapo-js`, you can import specific submodules:

- `@eduh_dev021/wappmeow`
- `@eduh_dev021/wappmeow/client`
- `@eduh_dev021/wappmeow/message`
- `@eduh_dev021/wappmeow/media`
- `@eduh_dev021/wappmeow/signal`
- `@eduh_dev021/wappmeow/store`
- `@eduh_dev021/wappmeow/appstate`
- `@eduh_dev021/wappmeow/auth`
- `@eduh_dev021/wappmeow/transport`
- `@eduh_dev021/wappmeow/protocol`
- `@eduh_dev021/wappmeow/retry`
- `@eduh_dev021/wappmeow/crypto`
- `@eduh_dev021/wappmeow/util`
- `@eduh_dev021/wappmeow/proto`

---

## 21. Migration & Full Equivalence: From `zapo-js` and from `Baileys` to `wappmeow`

### Part A: Coming from `zapo-js` (100% Drop-in + Exclusive Extras)

`@eduh_dev021/wappmeow` shares **100% of the `zapo-js@1.12.2` base API** — any code written for `zapo-js` works by just changing the package name in the `import`, and you gain all the exclusive features below with no hacks:

| `zapo` Package | `wappmeow` Equivalent | What changes / What `wappmeow` adds |
| :--- | :--- | :--- |
| `zapo-js` | `@eduh_dev021/wappmeow` | **100% compatible** + `sendTheme`, `clearTheme`, `uploadWallpaper`, `sendAlbum`, `type: 'gif'`, `newsletter.sendStatus`/`reactStatus`/`revokeStatus`/`fetchStatuses`/`fetchStatusUpdates`, unencrypted CDN download (`encHash == plainHash`), `SpoilerMessage` unwrapping and Meta AI Side-Chat retry-loop protection |
| `@zapo-js/native` | `@eduh_dev021/wappmeow-native` | `wappmeow` detects **either one** automatically (`WAPPMEOW_NATIVE_BACKEND` or `ZAPO_NATIVE_BACKEND`) |
| `@zapo-js/store-sqlite` | `@eduh_dev021/wappmeow-store-sqlite` | Same SQLite schema — you can open a `.sqlite` created with `zapo` directly, no migration! |
| `@zapo-js/store-redis` | `@eduh_dev021/wappmeow-store-redis` | Same keys and `storeTtlMs` |
| `@zapo-js/store-postgres` | `@eduh_dev021/wappmeow-store-postgres` | Same PostgreSQL schema + `startCleanup` |
| `@zapo-js/store-mysql` | `@eduh_dev021/wappmeow-store-mysql` | Same MySQL schema + `startCleanup` |
| `@zapo-js/store-mongo` | `@eduh_dev021/wappmeow-store-mongo` | Same collections and TTL indexes |
| `@zapo-js/media-utils` | `@eduh_dev021/wappmeow-media-utils` | Same `WaMediaProcessor` contract |
| `@zapo-js/voip` | `@eduh_dev021/wappmeow-voip` | Same `client.voip` plugin |
| `@zapo-js/voip-media` | `@eduh_dev021/wappmeow-voip-media` | Same SRTP / MLow engine |
| `@zapo-js/wam` | `@eduh_dev021/wappmeow-wam` | Same `client.wam` plugin |
| `@zapo-js/fake-server` | `@eduh_dev021/wappmeow-fake-server` | Same mock test server |
| `@zapo-js/mcp-server` | `@eduh_dev021/wappmeow-mcp-server` | Same multi-session MCP server |

### Part B: Coming from `@whiskeysockets/baileys`

| What you did in Baileys | How to do it in `@eduh_dev021/wappmeow` |
| :--- | :--- |
| `makeWASocket({ auth })` | `new WaClient({ store, sessionId: 'bot' })` + `await client.connect()` |
| `sock.requestPairingCode(num)` | `await client.auth.requestPairingCode(num, true, customCode?)` |
| `sock.ev.on('messages.upsert', ...)` | `client.on('message', (ev) => ...)` |
| `sock.ev.on('connection.update', ...)` | `client.on('connection', (ev) => ...)` + `client.on('auth_qr', ...)` |
| `sock.ev.on('group-participants.update', ...)` | `client.on('group', (ev) => ...)` |
| `sock.sendMessage(jid, { text }, { quoted })` | `await client.message.send(jid, text, { quote: ev })` |
| `sock.sendMessage(jid, { image, caption })` | `await client.message.send(jid, { type: 'image', media, mimetype: 'image/jpeg', caption })` |
| `sock.sendMessage(jid, { video, gifPlayback: true })` | `await client.message.send(jid, { type: 'gif', media, mimetype: 'video/mp4' })` |
| `sock.sendMessage(jid, { audio, ptt: true })` | `await client.message.send(jid, { type: 'audio', media, mimetype: 'audio/ogg; codecs=opus', ptt: true })` |
| `sock.sendMessage(jid, { sticker })` | `await client.message.send(jid, { type: 'sticker', media })` |
| `sock.sendMessage(jid, { react: { text, key } })` | `await client.message.send(jid, { type: 'reaction', emoji: text, target: ev })` |
| `sock.sendMessage(jid, { delete: key })` | `await client.message.send(jid, { type: 'revoke', target: ev })` |
| `sock.sendMessage(jid, { text, edit: key })` | `await client.message.send(jid, newText, { editKey: { id: key.id } })` |
| `sock.sendMessage(jid, { poll: { name, values } })` | `await client.message.send(jid, { type: 'poll', name, options: values })` |
| `sock.sendMessage(jid, { requestLocation: true })` | `await client.message.send(jid, { type: 'location-request' })` |
| *(Manual Chat Theme patch)* | `await client.message.sendTheme(jid, { colorSchemeId: 'Red@Minimal', media })` |
| *(Manual Album loop)* | `await client.message.sendAlbum(jid, [ ...items ])` |
| `downloadMediaMessage(msg, 'buffer')` | `Buffer.from(await client.message.downloadBytes(ev))` |
| `sock.readMessages([key])` | `await client.message.sendReceipt(ev, { type: 'read' })` |
| `sock.sendPresenceUpdate('composing', jid)` | `await client.presence.sendChatstate(jid, { state: 'composing' })` |
| `sock.groupMetadata(jid)` | `await client.group.queryGroupMetadata(jid)` |
| `sock.groupFetchAllParticipating()` | `await client.group.queryAllGroups()` |
| `sock.groupCreate(name, members)` | `await client.group.createGroup(name, members)` |
| `sock.groupUpdateSubject(jid, name)` | `await client.group.setSubject(jid, name)` |
| `sock.groupUpdateDescription(jid, desc)` | `await client.group.setDescription(jid, desc)` |
| `sock.groupSettingUpdate(jid, 'announcement')` | `await client.group.setSetting(jid, 'announcement', true)` |
| `sock.groupParticipantsUpdate(jid, [u], 'remove')` | `await client.group.removeParticipants(jid, [u])` (`add` / `promote` / `demote`) |
| `sock.groupInviteCode(jid)` | `await client.group.queryInviteCode(jid)` |
| `sock.groupAcceptInvite(code)` | `await client.group.joinGroupViaLink(code)` |
| `sock.groupLeave(jid)` | `await client.group.leaveGroup([jid])` |
| `sock.chatModify({ mute }, jid)` | `await client.chat.setChatMute(jid, true, timestampMs)` |
| `sock.chatModify({ pin }, jid)` | `await client.chat.setChatPin(jid, true)` |
| `sock.chatModify({ archive }, jid)` | `await client.chat.setChatArchive(jid, true)` |
| `sock.updateProfileName(name)` | `await client.profile.setPushName(name)` |
| `sock.updateProfileStatus(bio)` | `await client.profile.setStatus(bio)` |
| `sock.profilePictureUrl(jid, 'image')` | `(await client.profile.getProfilePicture(jid, 'image')).url` |
| `sock.updateProfilePicture(jid, buf)` | `await client.profile.setProfilePicture(buf, jid)` |
| `sock.updateBlockStatus(jid, 'block')` | `await client.privacy.blockUser(jid)` / `unblockUser(jid)` |
| `sock.groupAllowAdminReports(jid, allow)` | `await client.group.setAdminReports(jid, allow)` |
| `sock.groupFetchAdminReports(jid)` | `await client.group.getAdminReports(jid)` |
| `sock.groupReportMessageToAdmins(jid, msgId)` | `await client.group.reportMessageToAdmins(jid, msgId)` |
| `sock.logout()` | `await client.logout()` |

---

## License

Distributed under the **MIT** license by **Eduardo Develop (`@eduh_dev021`)**.
