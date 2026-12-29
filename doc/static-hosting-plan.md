# Moving the website to Firebase Hosting

**Status (29 December 2026):** the static build is ready; nothing has moved. Visitors are still served
by Cloud Run behind the load balancer.
**Outcome:** the same site at the same address, for almost nothing a month and with no server to attack.

This repository is public: keep costs, log extracts and firewall details out of this file.

## Why move

The site is seven pages with no form, login, database or API, and Contact is an email link. Next.js
builds every page in advance, so the server only hands out finished files.

Nearly all of today's cost is fixed, however few people visit: the load balancer, Cloud Armor and one
server that is always on.

## Why it has a load balancer today

Both reasons are about protecting a server.

1. **Organisation policy.** `run.allowedIngress` (`allowed_ingress_policy.yaml`) blocks direct public
   access to Cloud Run, so the load balancer is the only way in. Firebase Hosting isn't Cloud Run, so
   the policy doesn't apply to it.
2. **CVE-2025-55182.** Attackers could run code on a React/Next.js server. Cloud Armor blocks
   known attempts, and it needs the load balancer. Next.js has since been updated,
   and static files have no Next.js server to attack.

**While the site runs on Cloud Run, keep the load balancer.** Without it nobody can reach the site.

## The scanning

Bots constantly ask for files that would hold passwords or settings, such as `/.env.production`,
`/.git/config` and `/.aws/credentials`. In the last days of December 2026 they made more than half of
the site's requests. None of those files exist, so they get a "not found".

**On Firebase Hosting the bots still come and still get a "not found",** but from Google's file
servers. Only the files in `out/` are published: no server code, settings or passwords. There's no
server of ours to overload or break into.

## What changes, and what doesn't

| | Cloud Run (now) | Firebase Hosting |
| --- | --- | --- |
| Address, pages, text, titles | | The same |
| Old addresses (`/projects`, `/solutions`, `/technology`, `/research`) | `next.config.ts` | `firebase.json`; a test keeps the two the same |
| Images | Resized for each visitor | Prepared in advance as WebP in `src/assets` |
| Bot protection | Cloud Armor | None needed for static files |
| Deploying | Automatic on merge to `main` | `firebase deploy`, run by hand |
| Undoing a release | Redeploy an older image | Release history in the Firebase console |

**Free limits.** Without billing, Firebase Hosting allows 10 GB of storage and
[360 MB of data a day](https://firebase.google.com/pricing). The
busiest day in late December 2026 used about a tenth of that, bots included. If traffic grows, link billing and set a budget alert before reaching the limit.

**A contact form later.** `companywebsite.md` plans one for when email becomes a bottleneck. It will
need a small separate service. The organisation policy blocks calling a Cloud Run service directly
from the web, so choose its route then.

## The plan

Two builds exist until the move is finished: `npm run build` for Cloud Run and `npm run build:static`
for Firebase, which writes to `out/`. Merging to `main` still deploys Cloud Run only.

### 1. Prepare
- [ ] Merge the pull request that adds this file. It redeploys Cloud Run with smaller images; check
  the live site afterwards.
- [ ] Create a Firebase project for the site, with no billing account. Don't reuse
  the one that serves metalbrain.net: a mistake there could replace that site.

### 2. Try it on a temporary address
- [ ] From an up-to-date `main`:

  ```bash
  npm ci && npm run build:static
  firebase deploy --only hosting --project <project-id>
  ```

- [ ] On `https://<project-id>.web.app`, check every page on a phone and a computer, light and dark
  mode, the Contact link, the four old addresses and a made-up address (it should show "not found").

### 3. Switch the address
DNS for metalbrain.net is at GoDaddy. Pick a quiet time.
- [ ] Note the current record: `voltserviceltd` A `35.186.226.219`. Lower its TTL to 600 seconds.
- [ ] In Firebase › Hosting › Add custom domain, enter `voltserviceltd.metalbrain.net` and choose the
  option that verifies the domain and prepares the certificate **before** the switch.
- [ ] Add the TXT records it gives you. Wait until the certificate is ready.
- [ ] Replace the A record with Firebase's.
- [ ] Check `https://voltserviceltd.metalbrain.net` and `/research`, which is linked from emails
  already sent.

### 4. Watch for a week
- [ ] Look at the site and at Firebase's usage page every day or two. Compare usage with the 360 MB.
- [ ] Release changes to both: merge as usual, then run step 2's deploy.

**To go back,** set the A record to `35.186.226.219` again. Cloud Run, the load balancer and its
certificate must all still be there, so delete nothing before step 5.

### 5. Turn off the old hosting
The saving starts here. After this, going back means rebuilding with `Scripts/setup-load-balancer.sh`
and getting a new certificate.

Delete in this order, in the `voltservice-web` project:
- [ ] The Cloud Build trigger, first, so that a merge can't bring the service back.
- [ ] Forwarding rules `voltservice-web-https-fr` and `voltservice-web-http-fr`.
- [ ] Proxies `voltservice-web-https-proxy` and `voltservice-web-http-proxy`.
- [ ] URL maps `voltservice-web-url-map` and `voltservice-web-http-redirect`.
- [ ] Backend `voltservice-web-backend`, then the Cloud Armor policy `voltservice-web-armor-policy`,
  the certificate `voltservice-web-cert` and the network endpoint group `voltservice-web-neg`.
- [ ] The address `voltservice-web-lb-ip`. A reserved address still costs money when unused.
- [ ] The Cloud Run service `voltservice-web`, then the container images.
- [ ] The project's exception to `run.managed.requireInvokerIam`, which only the public service needed.

Leave the organisation's policies alone: they protect the other projects.

### 6. Tidy the code
- [ ] In a pull request, make the static build the only one, and remove `Dockerfile`, `compose.yaml`,
  `cloudbuild.yaml`, the Cloud Run and load balancer scripts, and the policy files.
- [ ] Decide whether releases stay manual or run from GitHub Actions.
- [ ] A month later, check that the project's cost has dropped to almost nothing.
