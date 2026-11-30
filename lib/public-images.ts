export const PUBLIC_GALLERY_PREFIX = "/storage/v1/object/public/gallery/";

export function publicGalleryPattern() {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "");
    return new URL(`${PUBLIC_GALLERY_PREFIX}**`, url.origin);
  } catch {
    return undefined;
  }
}

export function isOptimizableGalleryImage(src: string): boolean {
  try {
    const image = new URL(src);
    const pattern = publicGalleryPattern();
    return image.origin === pattern?.origin
      && image.pathname.startsWith(PUBLIC_GALLERY_PREFIX)
      && !image.search;
  } catch {
    return false;
  }
}
