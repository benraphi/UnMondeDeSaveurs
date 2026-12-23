# Un monde de saveurs

Site vitrine de Christophe Bonvalet, traiteur. React + Vite.

```bash
npm ci          # installe les versions exactes de package-lock.json
npm run dev     # site en local sur http://localhost:8080
npm run build   # version de production dans dist/
```

Node 22.22 ou plus récent est nécessaire.

## Où modifier quoi

- Menus et prix : `src/data/menus.js`
- Offre de la semaine : `src/pages/VenteAEmporter.jsx`
- Photos de la galerie : `src/data/photos.js` et `public/static/img/images_vente/`
- Adresse, téléphone, email : `src/data/contact.js`
- Couleurs et mise en page : `src/style.css`

Les anciennes pages retirées du site sont dans `archive/`.
