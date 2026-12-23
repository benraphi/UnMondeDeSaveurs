# Un monde de saveurs

Site vitrine de Christophe Bonvalet, traiteur. Next.js, exporté en pages HTML statiques.

```bash
npm ci          # installe les versions exactes de package-lock.json
npm run dev     # site en local sur http://localhost:8080
npm run build   # version de production dans out/
```

Node 20.9 ou plus récent est nécessaire.

## Où modifier quoi

- Menus et prix : `src/data/menus.js`
- Offre de la semaine : `src/app/venteaemporter/page.jsx`
- Photos de la galerie : `src/data/photos.js` et `public/static/img/images_vente/` (les miniatures sont créées par `npm run dev` et `npm run build` ; après un ajout, relancer la commande ou `npm run thumbnails`)
- Adresse, téléphone, email : `src/data/contact.js`
- Titre et description d'une page dans Google : `metadata` dans son `page.jsx`, sous `src/app/`
- Couleurs et mise en page : `src/style.css`

Les anciennes pages retirées du site sont dans `archive/`.
