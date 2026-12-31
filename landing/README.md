# BitBite landing page

The page for bitbite.co.za. It is plain HTML, CSS and JavaScript, separate from the Next.js client sites.

- `site/` is what goes online. Upload this folder to Cloudflare, or set it as the output directory.
- `source/` builds `site/index.html`. Don't edit `index.html` by hand.

## Changing the page

1. Edit the wording or styles in `source/build.py`.
2. Run `cd landing/source && python3 build.py`.
3. To look at it, run `python3 -m http.server 8000` in `landing/site` and open http://localhost:8000.

| To change | Edit |
| --- | --- |
| BitBite's WhatsApp number, demo menu | `site/order.js` |
| Clients in the logo strip | the `#strip` section in `source/build.py` |
| Popup timing | `site/page.js` |

## Saving numbers

Numbers are saved only when the visitor ticks the box. They go to the `leads` table in Supabase.

- `source/leads.sql` is the setup that was run there. It only needs to run again on a new Supabase project.
- `LEADS` in `site/order.js` holds the project URL and the publishable key. That key is meant to be public. Never put a secret key there.
- `.github/workflows/keep-database-awake.yml` checks in once a day, so Supabase doesn't pause the project.
