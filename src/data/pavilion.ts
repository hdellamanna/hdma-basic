export const pavilionSrcset = [960, 1440, 1920]
  .map((width) => `/images/floor/exposition-${width}.avif ${width}w`)
  .join(', ')
export const pavilionSizes = 'min(79vw, 91rem)'
export const mobileImage = '/images/floor/exposition-mobile.avif'
export const mobileMedia = '(max-width: 47.99rem)'
export function preloadPavilion() {
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = 'image'
  link.type = 'image/avif'
  if (matchMedia(mobileMedia).matches) link.href = mobileImage
  else {
    link.imageSrcset = pavilionSrcset
    link.imageSizes = pavilionSizes
  }
  link.fetchPriority = 'high'
  document.head.append(link)
}
