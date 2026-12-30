# ForLokMedia website

Marketing site for ForLokMedia, a product of Forlok Technologies. Next.js App Router, plain CSS, no backend.

```bash
npm install
npm run dev   # http://localhost:3005
```

- Prices, steps, checks and other copy: `src/lib/content.ts`
- Domain, contact address and links: `src/lib/site.ts` (or the variables in `.env.example`)
- The enquiry form opens the visitor's email app, or WhatsApp when `NEXT_PUBLIC_WHATSAPP_NUMBER` is set. Nothing is stored.

## Deploying

Import the folder as its own Vercel project (framework: Next.js), then add the domain under
Settings > Domains and create the DNS record Vercel shows.
