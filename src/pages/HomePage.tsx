import { useAppStore } from '../store/appStore';

export default function HomePage() {
  const { files, animations } = useAppStore();

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-6xl font-bold text-white mb-2">YH</h1>
          <p className="text-dark-muted text-lg">AI-Powered 3D Animation Generator</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-12">
          <div className="bg-dark-surface border border-dark-border rounded-2xl p-6">
            <p className="text-dark-muted text-sm mb-2">Files Uploaded</p>
            <p className="text-4xl font-bold text-white">{files.length}</p>
          </div>
          <div className="bg-dark-surface border border-dark-border rounded-2xl p-6">
            <p className="text-dark-muted text-sm mb-2">Animations Generated</p>
            <p className="text-4xl font-bold text-white">{animations.length}</p>
          </div>
        </div>

        {/* Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-white mb-6">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: '📁', title: 'Upload', desc: 'Support for .fbx, .obj, .vma, .zip' },
              { icon: '🤖', title: 'AI Generate', desc: 'Create animations from text prompts' },
              { icon: '🎮', title: '3D Viewer', desc: 'Interactive 3D model preview' },
            ].map((f) => (
              <div
                key={f.title}
                className="bg-dark-surface border border-dark-border rounded-xl p-6 hover:border-brand/30 transition-colors"
              >
                <p className="text-4xl mb-3">{f.icon}</p>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-dark-muted text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="bg-brand/10 border border-brand/20 rounded-xl p-6">
          <h3 className="text-white font-semibold mb-2">🔒 Completely Offline</h3>
          <p className="text-dark-muted">
            All processing happens in your browser. No data is sent to any server. Your files and animations are stored locally.
          </p>
        </div>
      </div>
    </div>
  );
}
