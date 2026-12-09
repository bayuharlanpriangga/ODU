import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasFileUpload,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasScaleSize,
  type OriasUploadedFileItem,
} from '@orias/ui';

const UPLOAD_CODE_TABS = [
  {
    id: 'dropzone',
    label: 'OriasFileUpload',
    title: 'OriasFileUpload.tsx — Portal Drag & Drop dengan Preview',
    code: `import { useState } from 'react';
import { OriasFileUpload, type OriasUploadedFileItem } from '@bayuharlanpriangga/orias-ui';

export function AttachmentPortal() {
  const [files, setFiles] = useState<OriasUploadedFileItem[]>([]);

  return (
    <OriasFileUpload
      label="Lampiran Karya & Gambar"
      accept="image/*,.pdf"
      multiple
      maxSizeMB={5}
      maxFiles={4}
      files={files}
      onChange={setFiles}
    />
  );
}`,
  },
] as const;

export function FileUpload() {
  const [size, setSize] = useState<OriasScaleSize>('sm');
  const [imageFiles, setImageFiles] = useState<OriasUploadedFileItem[]>([]);
  const [docFiles, setDocFiles] = useState<OriasUploadedFileItem[]>([]);

  return (
    <div className="space-y-10" data-testid="forms-subpage-file-upload">
      <OriasPlaygroundCard
        title="01. File Upload Portal"
        padding="lg"
        testId="forms-file-upload-playground"
        headerAction={
          <OriasTabs<OriasScaleSize>
            ariaLabel="Ukuran File Upload"
            value={size}
            onChange={setSize}
            size="xs"
            tabs={[
              { id: 'sm', label: 'SM' },
              { id: 'md', label: 'MD' },
              { id: 'lg', label: 'LG' },
            ]}
          />
        }
      >
        <div className="w-full max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 py-2">
          <OriasFileUpload
            size={size}
            label="Unggah Gambar & Thumbnail"
            accept="image/*"
            multiple
            maxSizeMB={5}
            maxFiles={4}
            files={imageFiles}
            onChange={setImageFiles}
            helperText="Otomatis menampilkan preview thumbnail saat gambar dipilih."
            testId="demo-upload-images"
          />

          <OriasFileUpload
            size={size}
            label="Unggah Dokumen Tunggal"
            accept=".pdf,.doc,.docx,.txt,image/*"
            multiple={false}
            maxSizeMB={10}
            title="Pilih 1 berkas gulungan dokumen"
            files={docFiles}
            onChange={setDocFiles}
            helperText="Validasi format dan batas ukuran berjalan otomatis."
            testId="demo-upload-single"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode File Upload
        </h2>
        <CodeBlock tabs={[...UPLOAD_CODE_TABS]} />
      </section>
    </div>
  );
}
