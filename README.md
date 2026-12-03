# FaceClash

**Two faces. One choice.** An independent BugBoy celebrity-favourite game.

## Start locally
Requires Node.js 22+. Run `npm install`, `npm test`, `npm run dev`. Without cloud credentials, solo practice runs locally and is explicitly unranked. For the production-oriented starter stack, see [deployment and current limitations](docs/DEPLOYMENT.md).

## Included
React/Vite interface, 90 candidate profiles across nine base categories plus mixed categories, winner-stays tournament engine, Cloudflare Worker and D1 vote recording, Firebase-authenticated private room lobby, host-only synchronized voting via authenticated WebSockets, six-player cap, 30-minute room expiration, one room creation per UTC day, QR and link invitations, basic leaderboards, a licence-aware Commons photo importer and experimental SFU camera/microphone code (disabled by default).

## Not yet included
Production-validated camera and microphone, measured media usage control, verified downloaded photographs until the importer runs, R2 delivery, production failover, Elo leaderboard processing, admin dashboard and real 2,500-user testing. No cloud services have been provisioned by this commit.

Do not deploy publicly until the release gates in the deployment guide are satisfied.
