import type { ArtworkSlot } from '../data/projects'

const preloadedUrls = new Set<string>()

export function getPrimaryArtworkSrc(slot: ArtworkSlot): string {
  return slot.webpSrc ?? slot.avifSrc ?? slot.src
}

export function preloadArtworkSlot(slot: ArtworkSlot): Promise<string> {
  const candidates = [slot.avifSrc, slot.webpSrc, slot.src, slot.fallbackSrc].filter(
    (value): value is string => Boolean(value),
  )

  const uniqueCandidates = Array.from(new Set(candidates))

  const tryLoad = (index: number): Promise<string> => {
    if (index >= uniqueCandidates.length) {
      return Promise.resolve('')
    }

    const url = uniqueCandidates[index]
    if (preloadedUrls.has(url)) {
      return Promise.resolve(url)
    }

    return new Promise((resolve) => {
      const img = new Image()
      img.onload = () => {
        preloadedUrls.add(url)
        resolve(url)
      }
      img.onerror = () => {
        void tryLoad(index + 1).then(resolve)
      }
      img.src = url
    })
  }

  return tryLoad(0)
}
