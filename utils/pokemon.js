export function getIdFromUrl(url) {
  return url.split('/').filter(Boolean).pop();
}

export function spriteUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
