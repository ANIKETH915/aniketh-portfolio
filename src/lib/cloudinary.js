const BASE = "https://res.cloudinary.com/dxypzacsq";

export const cloudVideo = (file) => `${BASE}/video/upload/${file}.mp4`;
export const cloudImage = (file) => `${BASE}/image/upload/${file}.webp`;
/** A smaller copy, made by Cloudinary. */
export const cloudThumb = (file) => `${BASE}/image/upload/c_limit,w_760,q_auto,f_webp/${file}.webp`;
/** A JPG that the browser saves instead of opening. */
export const cloudDownload = (file) => `${BASE}/image/upload/fl_attachment/${file}.jpg`;
