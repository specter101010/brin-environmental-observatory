export function growAsset(path: string) {
  return `${import.meta.env.BASE_URL}grow/${path.replace(/^\/+/, '')}`
}
