import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from 'react';
import { OriasButton } from '../Buttons/OriasButton';
import {
  calculateDiscountPercent,
  resolvePriceDisplay,
  validateProductImageFile,
} from '../../tokens/productCardUtils';

export interface OriasProductSwatch {
  id: string;
  label: string;
  color: string;
}

export interface OriasProductCardProps {
  /** Product title */
  title: string;
  /** Concise category label displayed above the title */
  category?: string;
  /** Optional short 1-line subtitle or highlight note */
  subtitle?: string;
  /** Active selling price (number formatted as Rupiah or custom string) */
  price: number | string;
  /** Optional crossed-out original price for promotional items */
  originalPrice?: number | string;
  /** Optional single concise top-left tag on the media stage (auto-fills "-XX%" if omitted and discount exists) */
  badge?: string;
  /** Optional product star rating (e.g. 4.9) */
  rating?: number;
  /** Optional review count next to the rating */
  reviewCount?: number;
  /** Product photo URL or data URL. When omitted & allowImageUpload is true, renders an interactive blank upload canvas. */
  imageUrl?: string | null;
  /** Descriptive alt text for the product photo */
  imageAlt?: string;
  /** Controls how the uploaded/provided product image fits the studio frame */
  imageFit?: 'cover' | 'contain';
  /** Media frame aspect ratio (default '4/3') */
  aspect?: '4/3' | '1/1' | '4/5';
  /** Highlights the card with Orias vivid 4-color featured prism aura & corner sparkles */
  featured?: boolean;
  /** Interactive variant color swatches */
  swatches?: readonly OriasProductSwatch[];
  /** Controlled active swatch ID */
  selectedSwatchId?: string;
  /** Callback when user picks a color swatch */
  onSelectSwatch?: (swatchId: string) => void;
  /** Controlled wishlist state */
  wishlisted?: boolean;
  /** Initial uncontrolled wishlist state */
  defaultWishlisted?: boolean;
  /** Callback when wishlist heart is toggled */
  onToggleWishlist?: (nextWishlisted: boolean) => void;
  /** Primary action button label (default 'Tambah') */
  ctaLabel?: string;
  /** Brief confirmation label shown after clicking the cart button */
  addedLabel?: string;
  /** Callback when the user clicks the cart/buy action */
  onAddToCart?: () => void;
  /** Enables interactive blank upload canvas (click or drag-and-drop) so users can test their own product photos */
  allowImageUpload?: boolean;
  /** Primary callout text inside the empty upload canvas */
  uploadPrompt?: string;
  /** Secondary helper hint inside the empty upload canvas */
  uploadHint?: string;
  /** Called with a data URL and File when the user uploads a product image */
  onImageUpload?: (dataUrl: string, file: File) => void;
  /** Called when the user clears the uploaded image back to the blank canvas */
  onImageRemove?: () => void;
  /** Optional data-testid prefix for automated verification */
  testId?: string;
  /** Extra utility classes on the outer card shell */
  className?: string;
}

const ASPECT_CLASS_MAP: Record<NonNullable<OriasProductCardProps['aspect']>, string> = {
  '4/3': 'aspect-[4/3]',
  '1/1': 'aspect-square',
  '4/5': 'aspect-[4/5]',
};

function ProductSparkle({ className = '' }: { className?: string }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 0.5L9.8 6.2L15.5 8L9.8 9.8L8 15.5L6.2 9.8L0.5 8L6.2 6.2L8 0.5Z"
        fill="#FFD426"
      />
    </svg>
  );
}

function ProductRatingStar() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 1.4L9.95 5.45L14.4 6.08L11.16 9.2L11.95 13.62L8 11.5L4.05 13.62L4.84 9.2L1.6 6.08L6.05 5.45L8 1.4Z"
        fill="#FFD426"
        stroke="#D4A300"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProductHeartIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={active ? '#5227CC' : 'none'}
      stroke={active ? '#5227CC' : '#545A6E'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19.5 12.57L12 20L4.5 12.57A5 5 0 0 1 12 5.95A5 5 0 0 1 19.5 12.57Z" />
    </svg>
  );
}

function ProductBagIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 8.5H18L19.2 19.5C19.3 20.3 18.65 21 17.85 21H6.15C5.35 21 4.7 20.3 4.8 19.5L6 8.5Z" />
      <path d="M9 8.5V6.5C9 4.84 10.34 3.5 12 3.5C13.66 3.5 15 4.84 15 6.5V8.5" />
    </svg>
  );
}

function ProductCanvasGlyph() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      {/* Astral offset ice backdrop */}
      <rect
        x="7"
        y="9"
        width="22"
        height="18"
        rx="5"
        fill="#E5F4FF"
        stroke="#93D2FF"
        strokeWidth="1.5"
      />
      {/* Main crystal frame */}
      <rect
        x="5"
        y="7"
        width="22"
        height="18"
        rx="5"
        fill="#FFFFFF"
        stroke="#5227CC"
        strokeWidth="1.7"
      />
      {/* Horizon mountain crystal silhouette */}
      <path
        d="M8.5 21.5L13.2 16.5L16.5 19.6L19.8 15.8L23.5 21.5"
        stroke="#49A6F2"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Citrine sun/sparkle */}
      <circle cx="12" cy="12.5" r="2" fill="#FFD426" stroke="#E5B800" strokeWidth="1" />
      {/* Floating outer Orias 4-point star */}
      <path
        d="M30 4.5L31 7.5L34 8.5L31 9.5L30 12.5L29 9.5L26 8.5L29 7.5L30 4.5Z"
        fill="#FFD426"
      />
    </svg>
  );
}

/**
 * OriasProductCard — Magical & Playful E-Commerce Product Card
 * Built on Orias UI's 4-color crystal palette (Putih Perak · Biru Ice · Ungu Royal · Kuning Cerah),
 * featuring spring levitation, prismatic sheen sweep, bouncy wishlist sparkles, swatch selector,
 * and an optional interactive blank upload canvas for live product photo testing.
 */
export function OriasProductCard({
  title,
  category,
  subtitle,
  price,
  originalPrice,
  badge,
  rating,
  reviewCount,
  imageUrl,
  imageAlt,
  imageFit = 'cover',
  aspect = '4/3',
  featured = false,
  swatches,
  selectedSwatchId,
  onSelectSwatch,
  wishlisted,
  defaultWishlisted = false,
  onToggleWishlist,
  ctaLabel = 'Tambah',
  addedLabel = 'Ditambah',
  onAddToCart,
  allowImageUpload = false,
  uploadPrompt = 'Unggah Foto Produk',
  uploadHint = 'Klik atau seret foto (PNG, JPG, WebP)',
  onImageUpload,
  onImageRemove,
  testId,
  className = '',
}: OriasProductCardProps) {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const addedTimerRef = useRef<number | null>(null);

  const [internalWishlisted, setInternalWishlisted] = useState(defaultWishlisted);
  const [heartTick, setHeartTick] = useState(0);
  const [internalSwatchId, setInternalSwatchId] = useState<string>(swatches?.[0]?.id ?? '');
  const [internalImageUrl, setInternalImageUrl] = useState<string | null>(null);
  const [fitMode, setFitMode] = useState<'cover' | 'contain'>(imageFit);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [imageBroken, setImageBroken] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setFitMode(imageFit);
  }, [imageFit]);

  useEffect(() => {
    setImageBroken(false);
  }, [imageUrl, internalImageUrl]);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const isWishlisted = wishlisted !== undefined ? wishlisted : internalWishlisted;
  const activeSwatchId = selectedSwatchId !== undefined ? selectedSwatchId : internalSwatchId;
  const resolvedImageUrl = imageUrl !== undefined ? imageUrl : internalImageUrl;
  const hasVisibleImage = Boolean(resolvedImageUrl && !imageBroken);

  const discountPct =
    typeof price === 'number' && typeof originalPrice === 'number'
      ? calculateDiscountPercent(price, originalPrice)
      : null;

  const resolvedBadge = badge ?? (discountPct !== null ? `-${discountPct}%` : undefined);
  const priceText = resolvePriceDisplay(price);
  const originalPriceText =
    originalPrice !== undefined ? resolvePriceDisplay(originalPrice) : null;

  const activeSwatch = swatches?.find((s) => s.id === activeSwatchId);

  const handleToggleWishlist = () => {
    const next = !isWishlisted;
    if (wishlisted === undefined) {
      setInternalWishlisted(next);
    }
    if (next) {
      setHeartTick((t) => t + 1);
    }
    onToggleWishlist?.(next);
  };

  const handleSelectSwatch = (swatchId: string) => {
    if (selectedSwatchId === undefined) {
      setInternalSwatchId(swatchId);
    }
    onSelectSwatch?.(swatchId);
  };

  const handleCartClick = () => {
    setJustAdded(true);
    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = window.setTimeout(() => {
      setJustAdded(false);
    }, 1350);
    onAddToCart?.();
  };

  const processFile = (file: File | undefined) => {
    if (!file) return;
    const validation = validateProductImageFile(file);
    if (!validation.ok) {
      setUploadError(validation.reason);
      return;
    }
    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        if (imageUrl === undefined) {
          setInternalImageUrl(reader.result);
        }
        onImageUpload?.(reader.result, file);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    processFile(file);
    // Reset input value so re-uploading the same filename still triggers onChange
    event.target.value = '';
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    if (!allowImageUpload) return;
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (!allowImageUpload) return;
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    if (!allowImageUpload) return;
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    processFile(file);
  };

  const handleRemoveImage = () => {
    setUploadError(null);
    if (imageUrl === undefined) {
      setInternalImageUrl(null);
    }
    onImageRemove?.();
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  return (
    <article
      data-testid={testId}
      data-orias-product-card="true"
      data-featured={featured ? 'true' : 'false'}
      data-has-image={hasVisibleImage ? 'true' : 'false'}
      className={`orias-product-card group relative flex flex-col p-2.5 text-[#1A1429] ${
        featured ? 'orias-product-card-featured' : ''
      } ${className}`}
    >
      {/* Hidden File Input for Interactive Upload Mode */}
      {allowImageUpload && (
        <input
          ref={fileInputRef}
          id={inputId}
          type="file"
          accept="image/*"
          data-testid={testId ? `${testId}-file-input` : undefined}
          onChange={handleFileChange}
          className="sr-only"
          aria-label={`Unggah foto produk untuk ${title}`}
        />
      )}

      {/* 1. Crystal Product Media Stage */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`orias-product-stage relative w-full ${ASPECT_CLASS_MAP[aspect]} rounded-[14px] overflow-hidden shrink-0 ${
          isDragging ? 'orias-product-upload-dragging' : ''
        }`}
      >
        {/* Subtle Prismatic Sheen Sweep on Card Hover */}
        <span aria-hidden="true" className="orias-product-sheen pointer-events-none" />

        {hasVisibleImage ? (
          <>
            <img
              src={resolvedImageUrl ?? undefined}
              alt={imageAlt ?? title}
              referrerPolicy="no-referrer"
              onError={() => setImageBroken(true)}
              data-testid={testId ? `${testId}-image` : undefined}
              className={`orias-product-media-img w-full h-full ${
                fitMode === 'contain' ? 'object-contain p-3' : 'object-cover'
              }`}
            />

            {/* Floating Upload Controls Overlay when user-uploaded or upload-enabled */}
            {allowImageUpload && (
              <div className="absolute bottom-2.5 left-2.5 right-2.5 z-20 flex items-center justify-between gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100 transition-opacity duration-200">
                <button
                  type="button"
                  onClick={() => setFitMode((m) => (m === 'cover' ? 'contain' : 'cover'))}
                  data-testid={testId ? `${testId}-fit-toggle` : undefined}
                  className="px-2.5 py-1 rounded-[9px] text-[11px] font-semibold bg-white/92 backdrop-blur-md text-[#1A1429] border border-[#D4DBE6] shadow-sm hover:border-[#49A6F2] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {fitMode === 'cover' ? 'Mode Penuh' : 'Mode Utuh'}
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={openFilePicker}
                    data-testid={testId ? `${testId}-replace-btn` : undefined}
                    className="px-2.5 py-1 rounded-[9px] text-[11px] font-semibold bg-white/92 backdrop-blur-md text-[#5227CC] border border-[#C8B8FA] shadow-sm hover:bg-[#EFEAFE] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Ganti Foto
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    aria-label={`Hapus foto produk ${title}`}
                    data-testid={testId ? `${testId}-remove-btn` : undefined}
                    className="px-2 py-1 rounded-[9px] text-[11px] font-semibold bg-white/92 backdrop-blur-md text-[#BE123C] border border-[#FECDD3] shadow-sm hover:bg-[#FFF1F4] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            )}
          </>
        ) : allowImageUpload ? (
          /* Blank Interactive Product Photo Canvas */
          <button
            type="button"
            onClick={openFilePicker}
            data-testid={testId ? `${testId}-upload-canvas` : undefined}
            className="orias-product-upload-canvas w-full h-full flex flex-col items-center justify-center text-center px-5 py-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#5227CC]"
          >
            <span className="orias-canvas-glyph-float inline-flex items-center justify-center w-14 h-14 rounded-[16px] bg-white/92 border border-[#D4DBE6] shadow-[0_3px_0_rgba(147,210,255,0.55),0_10px_22px_-12px_rgba(82,39,204,0.22)] mb-3">
              <ProductCanvasGlyph />
            </span>

            <span className="font-display text-sm font-bold text-[#1A1429]">
              {isDragging ? 'Lepaskan Foto di Sini' : uploadPrompt}
            </span>
            <span className="mt-1 text-[11px] text-[#545A6E] max-w-[230px] leading-relaxed text-balance">
              {uploadHint}
            </span>
            {uploadError && (
              <span className="mt-2 text-[11px] font-semibold text-[#BE123C]">
                {uploadError}
              </span>
            )}
          </button>
        ) : (
          /* Clean Non-Interactive Studio Canvas Fallback */
          <div className="w-full h-full flex flex-col items-center justify-center text-center px-5 py-4">
            <ProductCanvasGlyph />
            <span className="mt-2 text-xs font-medium text-[#545A6E]">Kanvas Foto Produk</span>
          </div>
        )}

        {/* Optional Single Top-Left Crystal Tag (Max 1 — never badge spam) */}
        {resolvedBadge && (
          <span
            className={`pointer-events-none absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-[10px] text-[11px] font-bold tracking-tight backdrop-blur-md shadow-[0_2px_0_rgba(147,210,255,0.45)] ${
              featured
                ? 'bg-[#FFFBE3]/95 text-[#7A5900] border border-[#FFD426]'
                : discountPct !== null
                ? 'bg-[#5227CC]/92 text-white border border-white/25'
                : 'bg-white/92 text-[#1A1429] border border-[#D4DBE6]'
            }`}
          >
            {featured && <ProductSparkle className="w-2.5 h-2.5" />}
            <span>{resolvedBadge}</span>
          </span>
        )}

        {/* Playful Wishlist Heart Crystal Button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-pressed={isWishlisted}
          aria-label={isWishlisted ? `Hapus ${title} dari favorit` : `Simpan ${title} ke favorit`}
          data-testid={testId ? `${testId}-wishlist` : undefined}
          className={`orias-heart-btn absolute top-2.5 right-2.5 z-10 w-9 h-9 rounded-[11px] inline-flex items-center justify-center cursor-pointer ${
            isWishlisted ? 'orias-heart-btn-active' : ''
          }`}
        >
          <span key={`heart-${heartTick}`} className={isWishlisted && heartTick > 0 ? 'orias-heart-pop inline-flex' : 'inline-flex'}>
            <ProductHeartIcon active={isWishlisted} />
          </span>
          {isWishlisted && heartTick > 0 && (
            <span key={`sparks-${heartTick}`} aria-hidden="true" className="orias-heart-sparks pointer-events-none">
              <span className="orias-heart-spark orias-heart-spark-1" />
              <span className="orias-heart-spark orias-heart-spark-2" />
              <span className="orias-heart-spark orias-heart-spark-3" />
            </span>
          )}
        </button>
      </div>

      {/* 2. Product Details & Pricing Body */}
      <div className="flex-1 flex flex-col px-2.5 pt-3.5 pb-2">
        {/* Clean Unboxed Metadata Line (Category · Rating) */}
        {(category || rating !== undefined) && (
          <div className="flex items-center justify-between gap-2 text-xs text-[#545A6E]">
            <span className="truncate font-medium">{category ?? ''}</span>
            {rating !== undefined && (
              <span className="inline-flex items-center gap-1 shrink-0 font-medium text-[#1A1429] tabular-nums">
                <ProductRatingStar />
                <span>{rating.toFixed(1)}</span>
                {reviewCount !== undefined && (
                  <span className="text-[#6B7285]">({reviewCount})</span>
                )}
              </span>
            )}
          </div>
        )}

        {/* Product Title */}
        <h3 className="mt-1 font-display text-base font-bold text-[#1A1429] leading-snug line-clamp-2">
          {title}
        </h3>

        {subtitle && (
          <p className="mt-1 text-xs text-[#545A6E] leading-relaxed line-clamp-2">
            {subtitle}
          </p>
        )}

        {/* Interactive Crystal Color Swatches */}
        {swatches && swatches.length > 0 && (
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2" role="radiogroup" aria-label={`Pilihan warna ${title}`}>
              {swatches.map((swatch) => {
                const isSelected = swatch.id === activeSwatchId;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={swatch.label}
                    title={swatch.label}
                    onClick={() => handleSelectSwatch(swatch.id)}
                    className={`w-5 h-5 rounded-full transition-transform duration-150 cursor-pointer ${
                      isSelected
                        ? 'scale-110 ring-2 ring-[#5227CC] ring-offset-2 ring-offset-white shadow-[0_2px_6px_rgba(82,39,204,0.28)]'
                        : 'border border-[#1A1429]/15 hover:scale-110'
                    }`}
                    style={{ backgroundColor: swatch.color }}
                  />
                );
              })}
            </div>
            {activeSwatch && (
              <span className="text-[11px] font-medium text-[#545A6E] truncate">
                {activeSwatch.label}
              </span>
            )}
          </div>
        )}

        {/* Bottom Price & Playful Cart Action Row (Pinned to bottom for aligned grid baselines) */}
        <div className="mt-auto pt-4">
          <div className="pt-3.5 border-t border-[#E9ECF2] flex items-end justify-between gap-3">
            <div className="min-w-0">
              {originalPriceText ? (
                <span className="block text-[11px] text-[#838A9E] line-through tabular-nums leading-tight">
                  {originalPriceText}
                </span>
              ) : (
                <span className="block text-[11px] text-[#545A6E] leading-tight">
                  Harga
                </span>
              )}
              <p className="mt-0.5 font-display text-lg font-extrabold text-[#5227CC] tabular-nums leading-none whitespace-nowrap">
                {priceText}
              </p>
            </div>

            <OriasButton
              variant={justAdded ? 'citrine' : featured ? 'primary' : 'ice'}
              size="sm"
              onClick={handleCartClick}
              data-testid={testId ? `${testId}-cta` : undefined}
              className={justAdded ? 'orias-cart-pop shrink-0' : 'shrink-0'}
            >
              <span className="inline-flex items-center gap-1.5">
                {justAdded ? (
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3.2 8.4L6.5 11.6L12.8 4.6"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <ProductBagIcon />
                )}
                <span>{justAdded ? addedLabel : ctaLabel}</span>
              </span>
            </OriasButton>
          </div>
        </div>
      </div>
    </article>
  );
}
