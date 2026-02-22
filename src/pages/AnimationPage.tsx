import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../store/appStore';
import { listFiles, saveAnimation, listAnimations } from '../utils/fileManager';
import { analyzeRig, generateAnimation } from '../utils/animationEngine';

export default function AnimationPage() {
  const { t } = useTranslation();
  const { addAnimation, updateAnimation } = useAppStore();
  const [files, setFiles] = useState<any[]>([]);
  const [selectedFileId, setSelectedFileId] = useState('');
  const [prompt, setPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [storedAnimations, setStoredAnimations] = useState<any[]>([]);

  useEffect(() => {
    loadFiles();
    loadAnimations();
  }, []);

  const loadFiles = async () => {
    const files = await listFiles();
    setFiles(files);
  };

  const loadAnimations = async () => {
    const anims = await listAnimations();
    setStoredAnimations(anims);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFileId) {
      setMessage({ type: 'error', text: t('animation.selectFile') });
      return;
    }
    if (!prompt.trim()) return;

    setGenerating(true);
    setMessage(null);

    try {
      const selectedFile = files.find((f) => f.id === selectedFileId);
      if (!selectedFile) throw new Error('File not found');

      const animationId = `anim_${Date.now()}`;

      // Add animation record
      addAnimation({
        id: animationId,
        fileId: selectedFileId,
        prompt,
        status: 'PROCESSING',
        createdAt: new Date().toISOString(),
      });

      // Analyze rig
      const rigData = analyzeRig();

      // Generate animation
      const { glbData } = await generateAnimation(rigData, prompt, animationId);

      // Save animation
      await saveAnimation(selectedFileId, prompt, glbData);

      // Update animation status
      updateAnimation(animationId, { status: 'COMPLETED' });

      setMessage({ type: 'success', text: t('animation.success') });
      setPrompt('');
      loadAnimations();
    } catch (error) {
      setMessage({ type: 'error', text: t('animation.error') });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2">{t('animation.title')}</h1>

        {/* Generate Form */}
        <form onSubmit={handleGenerate} className="bg-dark-surface border border-dark-border rounded-2xl p-6 mb-8">
          {/* File Selector */}
          <div className="mb-6">
            <label className="block text-dark-muted text-sm mb-2">Select File</label>
            <select
              value={selectedFileId}
              onChange={(e) => setSelectedFileId(e.target.value)}
              className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand/50"
            >
              <option value="">-- Select a file --</option>
              {files.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>

          {/* Prompt Input */}
          <div className="mb-6">
            <label className="block text-dark-muted text-sm mb-2">{t('animation.promptLabel')}</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={t('animation.promptPlaceholder')}
              rows={3}
              className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 text-white placeholder-dark-muted focus:outline-none focus:border-brand/50 resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={generating || !selectedFileId || !prompt.trim()}
            className="w-full bg-brand hover:bg-brand-dark disabled:opacity-50 text-white font-semibold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {generating && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            {generating ? t('animation.generating') : t('animation.generate')}
          </button>
        </form>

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

        {/* Animations List */}
        <h2 className="text-2xl font-semibold text-white mb-4">Generated Animations</h2>
        {storedAnimations.length === 0 ? (
          <div className="bg-dark-surface border border-dark-border rounded-xl p-8 text-center">
            <p className="text-dark-muted">{t('animation.noAnimations')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {storedAnimations.map((anim) => (
              <div key={anim.id} className="bg-dark-surface border border-dark-border rounded-xl p-4">
                <p className="text-white font-medium">{anim.prompt}</p>
                <p className="text-dark-muted text-sm mt-1">
                  {new Date(anim.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
