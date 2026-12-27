# MomGiftsUnder25.com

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

- Runs at 09:17 and 21:17 UTC. Each day shows 24 of the 40 gift ideas in `themes.json`, with a different product for each.
- A product must match its idea, be new, in stock and $25 or less.
- If Amazon fails, the last good site stays up and GitHub emails you. The page hides prices once they are 24 hours old.
- Edit `themes.json` to change ideas, jokes, scores or searches. `must` is the word the product title has to contain.

Check changes with `node --test`. Preview with `node build.mjs`, then serve `_site`.
