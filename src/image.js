// Les noms de fichiers contiennent des espaces et des accents : on les encode.
export const imageUrl = (file) => encodeURI('/static/img/' + file)
export const thumbnailUrl = (file) => encodeURI('/static/thumbs/' + file + '.webp')
