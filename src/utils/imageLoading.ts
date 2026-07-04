/**
 * Loads a blob/object URL into a fully decoded HTMLImageElement.
 * `decode()` ensures the image is ready for canvas drawImage before resolving.
 */
export async function loadImageElement(url: string): Promise<HTMLImageElement> {
  const image = new Image()
  image.src = url
  await image.decode()
  return image
}
