/**
 * UploadMode.jsx
 *
 * Lets the user pick a photo or video from their device gallery (or camera).
 *
 * - Images  → compressed via canvas, stored as base64 JPEG (permanent)
 * - Videos  → validated for ≤60s, stored as blob URL (session-only)
 *             User is notified of the session limitation.
 */

import { useRef, useState } from 'react';
import { Upload }           from 'lucide-react';
import { SpinnerRing }      from '../../components/Spinner';
import { compressImage, validateVideo } from '../../lib/media';

/**
 * @param {{
 *   onSave:     (item: object) => void,
 *   col:        string,
 *   showToast:  (msg: string) => void,
 * }} props
 */
export default function UploadMode({ onSave, col, showToast }) {
  const [error, setError]   = useState('');
  const [busy,  setBusy]    = useState(false);
  const fileInputRef        = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setBusy(true);
    setError('');

    try {
      if (file.type.startsWith('image/')) {
        // Compress and store permanently as base64
        const { src, ar } = await compressImage(file);
        onSave({ type: 'image', src, ar, col: col || null });

      } else if (file.type.startsWith('video/')) {
        // Validate duration then store blob URL (session-only)
        const { src, duration, ar } = await validateVideo(file);
        onSave({ type: 'video', src, duration, ar, col: col || null, session: true });
        showToast('Video saved for this session — use URL mode for permanent links');

      } else {
        setError('Only photos and videos are supported.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
      // Reset so the same file can be picked again
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Trigger button */}
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={busy}
        className="tap"
        style={{
          width:          '100%',
          padding:        16,
          background:     '#1C1C1E',
          border:         '0.5px solid rgba(255,255,255,0.07)',
          borderRadius:   18,
          color:          busy ? '#444' : '#FAFAFA',
          fontSize:       15,
          fontWeight:     600,
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
          gap:            10,
        }}
      >
        {busy ? (
          <>
            <SpinnerRing size={16} />
            Processing…
          </>
        ) : (
          <>
            <Upload size={16} />
            Choose Photo or Video
          </>
        )}
      </button>

      {/* Error message */}
      {error && (
        <p style={{ fontSize: 12, color: '#FF6B6B', lineHeight: 1.5, padding: '0 2px' }}>
          {error}
        </p>
      )}

      {/* Hidden file input — accepts images and videos */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      {/* Hint */}
      <p
        style={{
          fontSize:   11,
          color:      '#3A3A3C',
          lineHeight: 1.6,
          textAlign:  'center',
          padding:    '0 4px',
        }}
      >
        Photos are saved permanently.{'\n'}
        Videos are session-only — use the URL tab for permanent video links.
      </p>
    </div>
  );
}
