# Deployment and current scope

This is a development MVP. Do not present it as production-ready. Solo practice is usable without credentials. Ranked solo and authenticated squad play require a configured Cloudflare Worker, D1 and Firebase project. Room state is broadcast through authenticated Durable Object hibernating WebSockets; the real Cloudflare integration still requires testing. The 30-minute active room deadline, one room creation per UTC day, six-seat maximum and one simultaneous membership are implemented. Per-participant media quota, live media, global bandwidth admission, Turnstile UI, Elo rankings, admin dashboard, automatic failover, R2 delivery, moderation workflows and the 2,500-user capacity test are not implemented yet. The leaderboard uses smoothed win rate, not Elo. There is no claim of a completed media integration.

## Local development

1. Install Node.js 22+ and run npm install, npm test, npm run build.
2. Run npm run dev to use local practice mode.
3. Create a dedicated Firebase project, enable Google provider and authorize the frontend hostname. Populate .env.local using .env.example. Do not use CampusConnect credentials.
4. Create D1: npx wrangler d1 create faceclash. Replace the placeholder UUID in wrangler.toml, set FIREBASE_PROJECT_ID and WEB_ORIGIN. Run npx wrangler d1 migrations apply faceclash --local, then npm run worker. Set VITE_API_URL to the worker URL.
5. To deploy, apply remote D1 migrations and run npm run deploy after reviewing costs. Deploy the frontend to Cloudflare Pages using npm run build and dist as output. Update WEB_ORIGIN and VITE_API_URL to HTTPS production origins.
6. For photos, run npm run images:import from an internet-connected environment. This attempts one Commons photo per starter profile, checks a conservative licence allowlist and records source, author and licence. Review image identity and permissions before launch; missing images remain clearly labeled. Review birth dates and social links as well. Do not use random Google photos.

## Media plan (not enabled)

Cloudflare Realtime SFU and TURN; browser WebRTC at 150 kbps video and 24–32 kbps Opus audio. Implement private server-authorized media signaling, verified Firebase identity, room-owned session and track maps, serialized negotiation, explicit track closure, atomic global capacity reservations and participant-minute enforcement before enabling camera or microphone. Do not add an unauthenticated SFU proxy. 50 six-person camera rooms initially; expand only with tested capacity and budget approval. Estimated 1.47 GB per full 30-minute room with a 20% margin. Verify current provider pricing. R2 is for licensed images and backups, not live streams. The 100 GB planning cap is not a free storage allowance.

## Recovery plan (not deployed)

Use separate Oracle ARM Ubuntu and Google Cloud Run for stateless application recovery only, not SFU media. Implement portable API adapters, a single authoritative vote writer, D1 exports and restoration drills before enabling failover. Do not claim standby compute is automatically connected. Never share credentials with CampusConnect.

## Release gates

Run real integration tests with D1 and Firebase, browser tests across Android/iOS/desktop, rate-limit and abuse tests, WebSocket and WebRTC integration tests, image review, accessibility review, privacy and legal review. Do not release publicly until the operator implements an actual privacy contact, deletion policy and moderation controls. Validate 2,500 concurrent users separately from video capacity and receive approval for paid usage.