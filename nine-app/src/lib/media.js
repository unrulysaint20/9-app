/**
 * media.js
 *
 * Utilities for processing user-uploaded photos and videos before saving.
 *
 * - Images are compressed via Canvas to cap memory usage
 * - Videos are checked for the 60-second limit
 * - Both return aspect ratio (ar) so cards render at the correct shape
 */

const MAX_IMAGE_DIMENSION = 1200; // px — largest side allowed
const IMAGE_QUALITY       = 0.82; // JPEG quality 0–1

/**
 * Compress an image File and return a base64 JPEG data URL + aspect ratio.
 *
 * @param {File} file
 * @returns {Promise<{ src: string, ar: number }>}
 *   src — data URL
 *   ar  — height / width  (used as CSS aspect-ratio denominator)
 */
export function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error('Could not read the image file.'));

    reader.onload = (e) => {
      const img = new Image();

      img.onerror = () => reject(new Error('Could not decode the image.'));

      img.onload = () => {
        // Calculate scale factor — only scale down, never up
        const scale = Math.min(
          MAX_IMAGE_DIMENSION / img.width,
          MAX_IMAGE_DIMENSION / img.height,
          1
        );

        const w = Math.round(img.width  * scale);
        const h = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width  = w;
        canvas.height = h;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);

        resolve({
          src: canvas.toDataURL('image/jpeg', IMAGE_QUALITY),
          ar:  h / w,  // height:width ratio
        });
      };

      img.src = e.target.result;
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Check a video File's duration and return an object URL + metadata.
 * Rejects if the video exceeds 60 seconds.
 *
 * NOTE: The returned src is a blob object URL — it only lives for the
 * browser session.  Users should be informed that videos aren't persisted
 * across page reloads (localStorage can't hold binary blobs efficiently).
 *
 * @param {File} file
 * @returns {Promise<{ src: string, duration: number, ar: number }>}
 */
export function validateVideo(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const video     = document.createElement('video');

    video.preload = 'metadata';
    video.src     = objectUrl;

    video.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not read the video file.'));
    };

    video.onloadedmetadata = () => {
      if (video.duration > 60) {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Videos must be 60 seconds or shorter.'));
        return;
      }

      const ar =
        video.videoHeight > 0 && video.videoWidth > 0
          ? video.videoHeight / video.videoWidth
          : 1.5; // fallback portrait ratio

      resolve({
        src:      objectUrl, // blob URL — session only
        duration: Math.round(video.duration),
        ar,
      });
    };
  });
}
