# Beauty Bliss v6

Open this folder in VS Code. Run `npm install` then `npm run dev`.

Home opens first. Guests can browse 50 products. Add to Cart requires login; registration and login preserve the selected product and add it automatically. Buy Now opens delivery details directly, without another password prompt. Place Order displays an order ID and summary.

Frontend demo only: use dummy credentials and delivery details. No real payment or delivery.

Deploy without GitHub: `npm run build`, `npx vercel login`, `npx vercel --prod`.

## My Orders
After confirmation click View My Orders or use the My Orders navigation link. Orders are saved in localStorage separately for each registered email and displayed newest first. Refresh or log out and back in using the same account and browser to see the history. Previously completed v5 orders cannot be recovered because that version did not save order history. Use dummy delivery details.
