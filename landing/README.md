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

Numbers are saved only when the visitor ticks the box. Saving is off until both steps are done:

1. Run `source/leads.sql` once in the Supabase SQL editor.
2. Fill in `LEADS` in `site/order.js` with the project URL and the public anon key. Never use the service_role key.
