import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from 'react';
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../lib/context/OriasProvider';
import {
  formatUploadFileSize,
  matchesFileAccept,
} from '../../lib/utils/Forms/forms';

export interface OriasUploadedFileItem {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  previewUrl?: string;
}

export interface OriasFileUploadProps {
  id?: string;
  label?: string;
  helperText?: string;
  error?: string;
  /** Accepted MIME types or extensions (e.g. `"image/*,.pdf"`) */
  accept?: string;
  /** Allow multiple files (default true) */
  multiple?: boolean;
  /** Maximum file size per file in MB (default 5) */
  maxSizeMB?: number;
  /** Maximum number of files (default 5) */
  maxFiles?: number;
  /** Custom primary prompt inside the magical summoning portal */
  title?: string;
  /** Custom subtitle hint inside the dropzone */
  subtitle?: string;
  disabled?: boolean;
  /** Controlled files list */
  files?: readonly OriasUploadedFileItem[];
  onChange?: (files: OriasUploadedFileItem[]) => void;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  containerClassName?: string;
  className?: string;
  testId?: string;
}

const UPLOAD_SIZE: Record<OriasScaleSize, { pad: string; icon: number; title: string }> = {
  sm: { pad: 'px-4 py-5', icon: 44, title: 'text-xs' },
  md: { pad: 'px-5 py-6', icon: 52, title: 'text-sm' },
  lg: { pad: 'px-6 py-8', icon: 60, title: 'text-base' },
};

function ArcanePortalGlyph({ dragging, size }: { dragging: boolean; size: number }) {
  const gradId = `orias-portal-cloud-${useId().replace(/:/g, '')}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-300 ${
        dragging ? '-translate-y-1.5 scale-110' : 'group-hover:-translate-y-1'
      }`}
    >
      <defs>
        <linearGradient id={gradId} x1="10" y1="16" x2="54" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#E6F4FF" />
          <stop offset="100%" stopColor="#D8C9FF" />
        </linearGradient>
      </defs>

      {/* Subtle Summoning Halo */}
      <circle
        cx="32"
        cy="34"
        r="24"
        fill={dragging ? '#FFD426' : '#93D2FF'}
        fillOpacity={dragging ? '0.26' : '0.2'}
      />
      <circle
        cx="32"
        cy="34"
        r="21"
        stroke="#5227CC"
        strokeOpacity="0.32"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />

      {/* Enchanted Floating Cloud Scroll */}
      <path
        d="M 18 43 C 12.5 43 9 39 9 34 C 9 29.6 12.2 26.2 16.4 25.5 C 18 19.6 23.4 15.5 29.8 15.5 C 37 15.5 42.9 20.8 43.8 27.6 C 48.4 28 52 31.6 52 36.2 C 52 40.2 48.6 43 44 43 Z"
        fill={`url(#${gradId})`}
        stroke="#1A1429"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Rising Magic Arrow */}
      <path
        d="M 31 38 L 31 24 M 25.5 29.5 L 31 23.5 L 36.5 29.5"
        stroke="#5227CC"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Playful Citrine Twinkle Stars */}
      <path
        d="M 52 13 L 53.6 17.4 L 58 19 L 53.6 20.6 L 52 25 L 50.4 20.6 L 46 19 L 50.4 17.4 Z"
        fill="#FFD426"
        stroke="#1A1429"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M 12 16 L 13 18.8 L 15.8 19.8 L 13 20.8 L 12 23.6 L 11 20.8 L 8.2 19.8 L 11 18.8 Z"
        fill="#49A6F2"
      />
    </svg>
  );
}

/**
 * OriasFileUpload — Playful Arcane Summoning Portal Dropzone
 * Drag & drop or click to summon images & documents with automatic thumbnail previews,
 * MIME/extension & size validation, and tactile crystal artifact file cards.
 */
export function OriasFileUpload({
  id,
  label,
  helperText,
  error: externalError,
  accept,
  multiple = true,
  maxSizeMB = 5,
  maxFiles = 5,
  title = 'Tarik berkas ke portal atau klik untuk memilih',
  subtitle,
  disabled = false,
  files: controlledFiles,
  onChange,
  size,
  containerClassName = '',
  className = '',
  testId = 'orias-file-upload',
}: OriasFileUploadProps) {
  const resolvedSize = useOriasSize(size);
  const sz = UPLOAD_SIZE[resolvedSize];
  const autoId = useId();
  const inputId = id ?? autoId;
  const inputRef = useRef<HTMLInputElement>(null);

  const isControlled = controlledFiles !== undefined;
  const [internalFiles, setInternalFiles] = useState<OriasUploadedFileItem[]>([]);
  const [dragging, setDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const createdUrlsRef = useRef<string[]>([]);

  const items = isControlled ? [...controlledFiles] : internalFiles;
  const activeError = externalError ?? validationError;

  useEffect(() => {
    return () => {
      createdUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      createdUrlsRef.current = [];
    };
  }, []);

  const ingestFileList = (rawFiles: FileList | File[]) => {
    if (disabled) return;
    const incoming = Array.from(rawFiles);
    if (incoming.length === 0) return;

    const maxBytes = maxSizeMB * 1024 * 1024;
    const accepted: OriasUploadedFileItem[] = [];
    let errMsg: string | null = null;

    for (const file of incoming) {
      if (!matchesFileAccept(file.name, file.type, accept)) {
        errMsg = `Format "${file.name}" tidak didukung (${accept}).`;
        continue;
      }
      if (file.size > maxBytes) {
        errMsg = `"${file.name}" melebihi batas ${maxSizeMB} MB.`;
        continue;
      }

      let previewUrl: string | undefined;
      if (file.type.startsWith('image/') && typeof URL !== 'undefined') {
        previewUrl = URL.createObjectURL(file);
        createdUrlsRef.current.push(previewUrl);
      }

      accepted.push({
        id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        previewUrl,
      });
    }

    let next = multiple ? [...items, ...accepted] : accepted.slice(0, 1);
    if (multiple && next.length > maxFiles) {
      errMsg = `Maksimal ${maxFiles} berkas dalam satu portal.`;
      next = next.slice(0, maxFiles);
    }

    setValidationError(errMsg);
    if (!isControlled) setInternalFiles(next);
    onChange?.(next);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      ingestFileList(e.target.files);
      e.target.value = '';
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!disabled) setDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    if (!disabled && e.dataTransfer.files) {
      ingestFileList(e.dataTransfer.files);
    }
  };

  const handleRemove = (targetId: string) => {
    const next = items.filter((f) => f.id !== targetId);
    setValidationError(null);
    if (!isControlled) setInternalFiles(next);
    onChange?.(next);
  };

  const defaultSubtitle = `${accept ? `${accept} · ` : ''}Maks ${maxSizeMB} MB${
    multiple ? ` · Hingga ${maxFiles} berkas` : ''
  }`;

  return (
    <div className={`space-y-2 ${containerClassName}`} data-testid={testId}>
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold text-[#1A1429]">
          {label}
        </label>
      )}

      {/* Arcane Summoning Portal Dropzone */}
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        data-dragging={dragging ? 'true' : 'false'}
        data-testid={`${testId}-dropzone`}
        className={`group relative rounded-[20px] border-2 border-dashed ${sz.pad} text-center transition-all duration-200 cursor-pointer select-none overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC] ${
          dragging
            ? 'border-[#5227CC] bg-gradient-to-br from-[#F2EBFF] via-[#E8F5FF] to-[#FFFCE0] scale-[1.01] shadow-[0_14px_30px_-14px_rgba(82,39,204,0.42)]'
            : activeError
              ? 'border-[#FB7185] bg-[#FFF5F7]'
              : 'border-[#B8C4EA] hover:border-[#5227CC] bg-gradient-to-br from-[#FFFFFF] via-[#FAF8FF] to-[#F2F8FF] hover:shadow-[0_12px_26px_-18px_rgba(82,39,204,0.35)]'
        } ${disabled ? 'opacity-55 cursor-not-allowed' : ''} ${className}`}
      >
        {/* Subtle Decorative Arcane Corner Brackets */}
        <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#5227CC]/35 rounded-tl-[4px]" />
        <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-[#49A6F2]/45 rounded-tr-[4px]" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-[#49A6F2]/45 rounded-bl-[4px]" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#FFD426]/65 rounded-br-[4px]" />

        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={handleInputChange}
          className="sr-only"
        />

        <div className="relative z-10 flex flex-col items-center justify-center gap-1.5">
          <ArcanePortalGlyph dragging={dragging} size={sz.icon} />
          <p className={`font-display font-extrabold text-[#1A1429] ${sz.title}`}>
            {dragging ? 'Lepaskan untuk memanggil berkas ke portal ✦' : title}
          </p>
          <p className="font-mono text-[10.5px] text-[#6F7894]">
            {subtitle ?? defaultSubtitle}
          </p>
        </div>
      </div>

      {/* Uploaded Crystal Artifact Cards */}
      {items.length > 0 && (
        <div className="space-y-1.5" data-testid={`${testId}-list`}>
          {items.map((item) => {
            const ext = item.name.includes('.')
              ? item.name.split('.').pop()?.toUpperCase().slice(0, 4) ?? 'FILE'
              : 'FILE';
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2.5 rounded-[14px] border border-[#DCE5F7] bg-white px-2.5 py-2 shadow-[0_3px_0_rgba(82,39,204,0.08)]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {item.previewUrl ? (
                    <img
                      src={item.previewUrl}
                      alt={item.name}
                      className="w-9 h-9 rounded-[10px] object-cover border border-[#D8CEFA] shrink-0"
                    />
                  ) : (
                    <span className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-[#F3EEFF] to-[#E6F4FF] border border-[#D4C5FC] text-[#5227CC] font-mono text-[9.5px] font-extrabold inline-flex items-center justify-center shrink-0">
                      {ext}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="font-display text-xs font-bold text-[#1A1429] truncate">
                      {item.name}
                    </p>
                    <p className="font-mono text-[10px] text-[#6F7894] flex items-center gap-1.5">
                      <span>{formatUploadFileSize(item.size)}</span>
                      <span className="text-[#10B981] font-bold">✦ Siap</span>
                    </p>
                  </div>
                </div>

                {!disabled && (
                  <button
                    type="button"
                    onClick={() => handleRemove(item.id)}
                    aria-label={`Hapus ${item.name}`}
                    className="w-7 h-7 rounded-[9px] bg-[#FFF1F2] hover:bg-[#FFE4E6] text-[#E11D48] border border-[#FECDD3] inline-flex items-center justify-center text-xs font-bold transition-colors shrink-0 cursor-pointer"
                  >
                    ×
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {activeError ? (
        <p role="alert" className="text-[11px] font-medium text-[#BE123C]">
          {activeError}
        </p>
      ) : helperText ? (
        <p className="text-[11px] text-[#545A6E]">{helperText}</p>
      ) : null}
    </div>
  );
}
