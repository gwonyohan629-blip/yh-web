import { useRef, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../store/appStore';
import { saveFile, listFiles, deleteFile } from '../utils/fileManager';

export default function UploadPage() {
  const { t } = useTranslation();
  const { addFile, removeFile } = useAppStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [storedFiles, setStoredFiles] = useState<any[]>([]);

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    const files = await listFiles();
    setStoredFiles(files);
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!['zip', 'fbx', 'obj', 'vma'].includes(ext || '')) {
      setMessage({ type: 'error', text: t('upload.error') });
      return;
    }

    setLoading(true);
    try {
      const storedFile = await saveFile(file);
      addFile({
        id: storedFile.id,
        name: storedFile.name,
        type: storedFile.type,
        uploadedAt: storedFile.uploadedAt,
      });
      setMessage({ type: 'success', text: t('upload.success') });
      loadFiles();
    } catch (error) {
      setMessage({ type: 'error', text: t('upload.error') });
    } finally {
      setLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteFile(id);
      removeFile(id);
      loadFiles();
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to delete file' });
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2">{t('upload.title')}</h1>
        <p className="text-dark-muted mb-8">{t('upload.description')}</p>

        {/* Upload Button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={loading}
          className="w-full bg-brand hover:bg-brand-dark disabled:opacity-50 text-white font-semibold py-4 px-6 rounded-xl mb-6 transition-colors"
        >
          {loading ? t('upload.uploading') : t('upload.selectFile')}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".zip,.fbx,.obj,.vma"
          onChange={handleFileSelect}
        />

        {/* Message */}
        {message && (
          <div
            className={`p-4 rounded-xl mb-6 ${
              message.type === 'success'
                ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                : 'bg-red-500/10 border border-red-500/20 text-red-400'
            }`}
          >
            {message.text}
          </div>
        )}

        {/* File List */}
        <h2 className="text-2xl font-semibold text-white mb-4">{t('upload.myFiles')}</h2>
        {storedFiles.length === 0 ? (
          <div className="bg-dark-surface border border-dark-border rounded-xl p-8 text-center">
            <p className="text-dark-muted">{t('upload.noFiles')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {storedFiles.map((file) => (
              <div
                key={file.id}
                className="bg-dark-surface border border-dark-border rounded-xl p-4 flex items-center justify-between hover:border-brand/30 transition-colors"
              >
                <div className="flex-1">
                  <p className="text-white font-medium">{file.name}</p>
                  <p className="text-dark-muted text-sm mt-1">
                    {(file.data.byteLength / 1024 / 1024).toFixed(1)} MB
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(file.id)}
                  className="ml-4 p-2 text-dark-muted hover:text-red-400 transition-colors"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
