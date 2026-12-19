# ARANYA – Furniture Store Website

React + Vite (frontend) અને Express (backend) થી બનેલી furniture website. **MongoDB કે કોઈ database ની જરૂર નથી.** Orders, sign-ups અને contact messages `backend/data/*.json` ફાઇલોમાં save થાય છે.

## Screenshots

| Home | Shop |
|---|---|
| ![Home page](docs/screenshots/home.jpg) | ![Shop with filters](docs/screenshots/shop.jpg) |
| **Cart drawer** | **Checkout with coupon** |
| ![Cart drawer](docs/screenshots/cart.jpg) | ![Checkout](docs/screenshots/checkout.jpg) |

**Demo video:** see `Aranya-demo-with-music.mp4` (sale popup, filters, product page, wishlist, cart and checkout).

## ચલાવવા માટે (Windows / Mac / Linux)

Node.js 18.17 કે તેથી નવું હોવું જોઈએ.

```bash
cd aranya-furniture-store
npm install
npm start
```

- `npm start` હવે **root folder** માં અથવા **frontend folder** માં, બંનેમાં ચાલે છે. જો કોઈ folder ના packages install ન હોય તો `npm start` પોતે install કરી લે છે.
- `npm start` પહેલા API (http://localhost:5050) ચાલુ કરે છે, પછી website (http://localhost:5173) સીધી **Google Chrome** માં ખોલે છે.
- જો esbuild વિશે warning આવે, તો `frontend` folder માં જઈને આ ચલાવો: `npm install-scripts approve esbuild`

Production માટે: `npm run prod` (site build કરીને બધું http://localhost:5050 પર ચલાવે છે).

## Website માં શું છે

- **Popup offer**: site ખૂલતાં જ ઉપર image વાળું popup આવે છે. X, બહાર click અથવા Esc થી બંધ થાય છે. એક browser session માં એક જ વાર આવે છે. Sign up કરવાથી `ARANYA10` code મળે છે (checkout માં 10% off).
- **Hero video**: તમારા photos માંથી બનાવેલો showroom film background માં ચાલે છે, play/pause button સાથે.
- **3D/4D animation**: hero માં ફરતી 3D photo ring (mouse પ્રમાણે નમે છે), 3D tilt cards, hover થી ખૂલતું 3D room accordion, scroll સાથે ચાલતો lookbook, 3D coverflow carousel અને scroll પર સીધા થતા cards.
- **Hover effects**: card lift + glare + photo zoom + "View details" button, brass shine buttons, underline nav, zoom lens (product page).
- Shop page (category, price, sort, search), product page (zoom gallery, qty, wishlist), cart drawer, checkout (Cash on delivery), wishlist, About, Contact.

## Photos અને video ક્યાં છે

Website માં હવે **તમારી zip (Furnitures photos) ના photos** જ વપરાય છે. બધા photos આ zip માં જ છે: `frontend/public/media/`

| Folder | શું છે |
|---|---|
| `media/products/` | 55 products ના photos (`.webp`, નામ product પ્રમાણે, દા.ત. `moonlit-cloud-bed.webp`) |
| `media/rooms/` | room inspiration માટેના 4 room photos |
| `media/film/` | તમારા photos માંથી બનાવેલો showroom video (`showroom.mp4`) અને poster |

નવો product ઉમેરવો હોય તો photo ને `media/products/` માં મૂકો અને `backend/src/catalog.js` માં એક line ઉમેરો. એક product ના વધારે photos હોય તો `images: [...]` માં બધા લખો: બીજો photo card પર hover થતાં દેખાશે અને product page પર thumbnails આવશે.

## બદલવા માટે

- Products, prices, text: `backend/src/catalog.js`
- Coupon codes: `backend/src/catalog.js` → `COUPONS`
- Colors: `frontend/src/styles.css` ની ઉપર `:root` માં (`--brass`, `--bg`, વગેરે)
- Popup: `frontend/src/components/SalePopup.jsx`
- Contact details અને showroom address: `frontend/src/pages/Other.jsx` અને `frontend/src/components/Footer.jsx`

## તમારી જૂની terra-store વિશે

ત્યાં "We couldn't load this" એટલે આવતું હતું કે backend ને **MongoDB** જોઈએ છે (`backend/src/config/db.js`), અને MongoDB ન મળે તો server બંધ થઈ જાય છે. ત્યાં images પણ `picsum.photos` ના random photos હતા. આ નવી ARANYA site ને database ની જરૂર નથી.
