# Changelog — `@eduh_dev021/wappmeow`

## 1.15.1

Auditoria do payload de Chat Themes (paridade Baileys 7.3.0 `prepareChatThemeMessage`).

- `animatedImage` no `sendTheme()`/`{ type: 'theme' }`: expõe o `animatedWallpaper` (`animatedWallpaperId` + `dimLevel`) — o campo existia no proto mas não era alcançável pela API de alto nível.
- `stockImage.dimLevel` agora é omitido quando não informado (igual ao Baileys `buildWallpaper`); antes enviava sempre `0.1`.
- Envio de tema valida o destino (só grupos, LIDs e PVs; newsletter e `status@broadcast` lançam erro — paridade `isThemeableChat`).
- Timestamp do setting é gerado após o upload do wallpaper (igual Baileys: "the newest theme wins") — verificado.
- README reescrito 100% em inglês, com novos exemplos: `animatedImage`, `defaultWallpaper`, `poll-add-option` e métodos de relatório de admin na tabela de migração.
- Testes: 2112 (2109 pass / 0 fail / 3 skipped flow) | typecheck OK | build OK.

## 1.15.0

Sincronização completa com **zapo-js 1.14.0**, **whatsmeow (tulir) Dez/2026** e **Baileys 7.2.4/7.3.0**.

- **Sync zapo-js v1.12.2 → v1.14.0** (base do fork): mensagens agendadas (`scheduleAt` + `revealKeyId` + `{ type: 'unschedule' }`), coexistência com Cloud API (`client.mobile.connectBusinessPlatform(qr, {shareHistory})` / `disconnectBusinessPlatform()`, eventos `hosted_notification` e `coex_history_requested`, credencial `advAccountType`), mídia de canal sem criptografia (`newsletter.uploadMedia`/`downloadMedia`, `resolvePlaintextMediaPayload`, download em posts de canal), PQXDH pós-quântico (ML-KEM-1024) + Noise pós-quântico (`noisePq: 'enable' | 'enforce'`), hardening de pre-keys PQ, username de 6 caracteres, fixes de retry/presença/getContextInfo, stores persistindo `advAccountType` e pre-keys PQ.
- **Port whatsmeow #1402 (Dez/2026)** — recebimento de mensagens agendadas: eventos MEX `scheduled_message_post` / `scheduled_message_reveal` (`xwa2_notify_scheduled_message_*`), meta `<meta type="scheduled_message">` em `WaIncomingMessageEvent.scheduled` e `decryptConditionalRevealMessage()` público para abrir o payload selado (AES-256-GCM).
- **Port whatsmeow #1404** — nibble 12 decodifica como `:` no binary decoder (WA Web empacota `:` como nibble 12).
- **Port Baileys `addPollOption`** — novo send type `'poll-add-option'`: sela `pollAddOptionMessage` como `secretEncryptedMessage` (tipo 5) com a use-case secret `Poll Add Option` + `messageAssociation` `POLL_ADD_OPTION` (round-trip verificado com o decoder de addons).
- **Grupos suspensos** (Baileys 7.3.0): campo `suspended` no metadata de grupo + notificação `SUSPENDED` — já incluídos via sync zapo.
- **Versão WA Web default**: `2.3000.1060042243` (mesma do Baileys 7.3.0), com auto-fetch e validade de 60 dias preservados.
- Já presente do whatsmeow Nov/2026 (sync 1.13.0): bot forwarded unwrap, `member_share_group_history_mode`, media type de group history bundles, NACK 495 Meta AI, mídia sem criptografia.
- **`requestLocation` (Baileys 7.3.0)** — novo send type `{ type: 'location-request' }`: envia a bolha `requestLocationMessage` pedindo a localização do contato (o campo proto 136 já existia no spec).
- **Offer buttons `limitedTimeOffer` (Baileys 7.3.0)** — `applyLimitedTimeOfferToButtonParams(buttonParamsJson, offer)`: injeta o cartão de oferta por tempo limitado no `buttonParamsJson` do botão native-flow (`limited_time_offer` com `text`, `url`, `copy_code`, `expiration_time`), o formato que o WhatsApp Web oficial usa depois que os botões comuns de copy-code quebraram.
- **Relatórios de admin em grupos (Baileys 7.3.0)** — `client.group.setAdminReports(jid, allow)` (`allow_admin_reports` / `not_allow_admin_reports`), `client.group.getAdminReports(jid)` (retorna `WaGroupAdminReport[]` com reporters e timestamps) e `client.group.reportMessageToAdmins(jid, messageId)`; o metadata de grupo já expõe `allowAdminReports`.
- whatsmeow #1399 (escape do pack ID no FetchStickerPack) e #1386 (sendfb) seguem N/A: o wappmeow não tem fetch de sticker pack nem bridge Meta.


## 1.14.1

- **Compressão Progressiva Automática `<= 1 MB` na Figurinha + Áudio Longo (até 10+ minutos)**:
  - `toWebpSticker` / `sendAudioSticker` agora comprimem automaticamente qualquer imagem, GIF, vídeo ou WebP grande em múltiplos estágios (`libwebp` `-compression_level 6`, ajuste progressivo de FPS/qualidade/escala interna com canvas `512x512` transparente) garantindo **nunca passar de `1 MB` (`1_000_000` bytes)** e preservando **até `15` segundos** de animação (`WA_DEFAULT_MAX_STICKER_SECONDS = 15`).
  - `toStickerAudio` / `sendAudioSticker` suportam **áudios de até `10` minutos (`600s`) por padrão** (`WA_DEFAULT_MAX_AUDIO_SECONDS = 600`, Opus `48k` VBR até `64 MiB`), ou duração **100% ilimitada** passando `maxAudioSeconds: 0`.

## 1.14.0

- **Suporte Nativo Completo a Figurinhas com Áudio (`audioStickerMessage` — campo 134 + `StickerMessage.audioMessage` campo 26)**:
  - `client.message.sendAudioSticker(jid, input, options)` e `client.message.send(jid, { type: 'audio-sticker', ... })`.
  - Aceita `Buffer`/`Uint8Array`, caminho de arquivo, `Readable` **ou diretamente eventos `WaIncomingMessageEvent` / `Proto.IMessage`** (imagem, vídeo, figurinha ou áudio marcado).
  - Conversão automática nativa via `ffmpeg` (`toWebpSticker` `512x512 <= 2 MiB` + `toStickerAudio` `audio/ogg; codecs=opus` `48kHz`), incluindo extração simultânea de WebP animado + trilha sonora a partir de um único vídeo!
  - Inspetores binários em puro TypeScript sem processos externos quando já em WebP + OGG/Opus (`detectWebpMetadata` `VP8`/`VP8L`/`VP8X`/`ANMF` + `parseOggOpusDurationSeconds`).
  - Recebimento e download nativos: `isAudioStickerMessage()`, `extractAudioSticker()` (com fallback `$unknowns`) e `client.message.downloadAudioSticker()`.

## 1.13.0

- **Temas de Conversa & Papel de Parede Nativos (`CHAT_THEME_SETTING = 34`)**: `sendTheme()`, `clearTheme()`, `uploadWallpaper()`, `WA_OFFICIAL_COLOR_SCHEMES` (20 paletas oficiais) e `WA_THEME_PALETTES`.
- **Álbuns, GIFs e Status de Canal**: `sendAlbum()`, suporte nativo a `{ type: 'gif' }` e métodos completos de `client.newsletter.{sendStatus, reactStatus, revokeStatus, fetchStatuses, fetchStatusUpdates}`.
- **Versão Oficial Web & Android com Validade Automática**:
  - `fetchLatestWaWebVersion()` e `fetchWaWebVersionHistory()` puxando direto de `https://wppconnect.io/pt-BR/whatsapp-versions/` com validação de `expiresAt` (`isExpired === false`) e fallback automático (`versions.json` -> `sw.js`).
  - `fetchLatestWaMobileVersion()` atualizado para Android (`2.YY.WW.RR`) com validação de janela de 60 dias (`apkpure` -> `google-play`).
  - `recoverFromClientTooOld` ativo por padrão (`true`) e renovação automática caso `WA_VERSION_EXPIRES_AT` / `WA_MOBILE_VERSION_EXPIRES_AT` expirem.
- **Melhorias de Estabilidade (`whatsmeow` Nov 2026)**: NACK `495` em `msmsg` do Meta AI, mídias sem criptografia (`encSHA256 == plainSHA256`), cabeçalhos CDN oficiais, desencapsulamento de `SpoilerMessage` e `Poll Add Option`.
- **Documentação Unificada Completa (`README.md`)**: 21 seções cobrindo 100% da base `zapo-js`, equivalências `Baileys` e recursos exclusivos `wappmeow`.
