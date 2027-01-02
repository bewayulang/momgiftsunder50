# MomGiftsUnder50.com

A static page plus a job that pulls products, photos and prices from Amazon's Creators API and republishes the site to GitHub Pages.

## Set up

1. Put these files in a **public** GitHub repository, on the `main` branch.
2. Settings > Pages > Source: **GitHub Actions**. Set the custom domain there and point your domain's DNS at GitHub Pages.
3. The Associates tag `jamoe9006-20` is built in. To use another, add a variable `AMAZON_PARTNER_TAG` under Settings > Secrets and variables > Actions.
4. Actions > Refresh gifts > Run workflow. The site is up with affiliate links and **no prices**.
5. Under Settings > Secrets and variables > Actions, add the Creators API credentials:
   - Secret `AMAZON_CREDENTIAL_ID`
   - Secret `AMAZON_CREDENTIAL_SECRET`
   - Variable `AMAZON_CREDENTIAL_VERSION`, only if it is not `3.1`.
6. Until Amazon counts 10 qualifying sales in the past 30 days, it answers `AssociateNotEligible` and the site is built without prices. Each run asks again, so live products appear by themselves once the account qualifies.

Never put the credentials in a file here.

## How it behaves

- Runs at 09:17 and 21:17 UTC. Every gift idea in `gifts.js` shows a different Amazon product each day, in a new order.
- A product must match its idea, be new, in stock and $50 or less.
- If Amazon fails, the last good site stays up and GitHub emails you. The page hides prices once they are 24 hours old.
- Edit `gifts.js` to change gifts, jokes, tips, card messages, scores and filter tags. Its first lines explain every field.
- Edit `guides.js` to change or add a gift guide page. Each entry becomes `/guides/<slug>/`, and joins the sitemap and the lists of guides by itself. Give each one its own introduction and reasons: near-copies hurt the site in search.
- Shortcut links such as `/#mother-in-law` or `/#first-mothers-day` open the page already filtered. They are listed under `SETS` in `index.html`.

## Pinterest

`pins/pins.json` holds the pins and `pins/img/` their pictures. Each build publishes the ones that are due as RSS feeds, one per board, and Pinterest turns new feed items into pins. Posting started on `start` in `pins.mjs`; while that is `null`, nothing is published.

1. On Pinterest, use a business account and make these boards: Gifts for Mom, Mother’s Day Gift Ideas, Funny Gifts for Mom, Christmas Gifts for Mom.
2. Claim the website with the HTML tag option. Put the tag's `content` value in `verify` in `pins.mjs`, push to `main`, wait for the site to update, then finish the claim.
3. Set `start` in `pins.mjs` to today's date and push. Three pins go out that day, one for each board but Christmas, then one a day.
4. In Pinterest's settings, under bulk create / auto-publish, connect each feed to its board:
   - `https://momgiftsunder50.com/pins/gifts-for-mom.xml`
   - `https://momgiftsunder50.com/pins/mothers-day.xml`
   - `https://momgiftsunder50.com/pins/funny.xml`
   - `https://momgiftsunder50.com/pins/christmas.xml`, which appears on September 15

To stop, disconnect the feeds on Pinterest. Setting `start` back to `null` also removes the pictures and feeds from the site. Do not change `start` or the order of `pins.json` once pins are going out, as that changes which ones are due.

To change or add pins, edit `pins/tools/copy.mjs`, then run `node pins/tools/copy.mjs && node pins/tools/render.mjs`. Only the second needs Playwright. New pins join the end of the queue.

Check changes with `node --test`. Preview with `node build.mjs`, then serve `_site`.
