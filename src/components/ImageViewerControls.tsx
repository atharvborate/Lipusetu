import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Eye, Contrast, Sun, Sliders, RefreshCw, Maximize2 } from 'lucide-react';

interface ImageViewerControlsProps {
  imageUrl: string;
  onSelectPreset?: (sampleId: string) => void;
  title?: string;
}

export const ImageViewerControls: React.FC<ImageViewerControlsProps> = ({
  imageUrl,
  onSelectPreset,
  title
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);
  const [contrast, setContrast] = useState<number>(100);
  const [brightness, setBrightness] = useState<number>(100);
  const [invert, setInvert] = useState<boolean>(false);
  const [grayscale, setGrayscale] = useState<boolean>(false);
  const [showFilters, setShowFilters] = useState<boolean>(false);

  const resetAll = () => {
    setZoom(1);
    setRotation(0);
    setContrast(100);
    setBrightness(100);
    setInvert(false);
    setGrayscale(false);
  };

  const imageFilterStyle = {
    filter: `contrast(${contrast}%) brightness(${brightness}%) ${invert ? 'invert(100%)' : ''} ${grayscale ? 'grayscale(100%)' : ''}`,
    transform: `scale(${zoom}) rotate(${rotation}deg)`,
    transition: 'transform 0.2s ease, filter 0.2s ease'
  };

  return (
    <div className="flex flex-col h-full bg-parchment-200/50 rounded-2xl border border-parchment-300 overflow-hidden shadow-inner">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between p-3 bg-parchment-100/90 border-b border-parchment-300 gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
            हस्तलिखित दर्शक (Manuscript Inspector)
          </span>
          {title && (
            <span className="text-xs bg-royal-maroon/10 text-royal-maroon px-2 py-0.5 rounded-full font-medium truncate max-w-[200px]">
              {title}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          {/* Zoom Controls */}
          <button
            onClick={() => setZoom(z => Math.max(0.6, z - 0.2))}
            className="p-1.5 rounded-lg bg-parchment-200 hover:bg-parchment-300 text-ink-dark transition-colors"
            title="झूम कमी करा (Zoom Out)"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono px-1.5 text-ink-muted min-w-[3rem] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom(z => Math.min(3.0, z + 0.2))}
            className="p-1.5 rounded-lg bg-parchment-200 hover:bg-parchment-300 text-ink-dark transition-colors"
            title="झूम वाढवा (Zoom In)"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          {/* Rotate */}
          <button
            onClick={() => setRotation(r => (r + 90) % 360)}
            className="p-1.5 rounded-lg bg-parchment-200 hover:bg-parchment-300 text-ink-dark transition-colors"
            title="९०° फिरवा (Rotate)"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* Filters Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-1.5 rounded-lg transition-colors flex items-center gap-1 text-xs font-medium ${
              showFilters ? 'bg-royal-maroon text-white' : 'bg-parchment-200 hover:bg-parchment-300 text-ink-dark'
            }`}
            title="शाई सुधारणा फिल्टर्स (Enhance Ink / Filters)"
          >
            <Sliders className="w-4 h-4" />
            <span className="hidden sm:inline">फिल्टर्स</span>
          </button>

          {/* Reset */}
          <button
            onClick={resetAll}
            className="p-1.5 rounded-lg bg-parchment-200 hover:bg-parchment-300 text-ink-muted hover:text-ink-dark transition-colors"
            title="मूळ आकार (Reset)"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Expandable Image Processing Filter Bar */}
      {showFilters && (
        <div className="p-3 bg-parchment-200/90 border-b border-parchment-300 text-xs flex flex-wrap gap-4 items-center animate-in slide-in-from-top-1">
          <div className="flex items-center gap-2">
            <Contrast className="w-3.5 h-3.5 text-ink-muted" />
            <span>काँट्रास्ट:</span>
            <input
              type="range"
              min="50"
              max="250"
              value={contrast}
              onChange={e => setContrast(Number(e.target.value))}
              className="w-24 accent-royal-maroon"
            />
            <span className="font-mono text-[10px]">{contrast}%</span>
          </div>

          <div className="flex items-center gap-2">
            <Sun className="w-3.5 h-3.5 text-ink-muted" />
            <span>प्रकाश:</span>
            <input
              type="range"
              min="50"
              max="200"
              value={brightness}
              onChange={e => setBrightness(Number(e.target.value))}
              className="w-24 accent-royal-maroon"
            />
            <span className="font-mono text-[10px]">{brightness}%</span>
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1.5 cursor-pointer font-medium select-none">
              <input
                type="checkbox"
                checked={invert}
                onChange={e => setInvert(e.target.checked)}
                className="rounded accent-royal-maroon"
              />
              <span>उलटी शाई (Invert Negative)</span>
            </label>

            <label className="flex items-center gap-1.5 cursor-pointer font-medium select-none">
              <input
                type="checkbox"
                checked={grayscale}
                onChange={e => setGrayscale(e.target.checked)}
                className="rounded accent-royal-maroon"
              />
              <span>कृष्णधवल (Grayscale)</span>
            </label>
          </div>
        </div>
      )}

      {/* Image Display Canvas Area */}
      <div className="flex-1 overflow-auto relative p-4 flex items-center justify-center min-h-[380px] max-h-[520px] bg-parchment-300/30">
        <div className="relative shadow-parchment-lg rounded-xl overflow-hidden max-w-full">
          <img
            src={imageUrl}
            alt="Modi Script Manuscript"
            style={imageFilterStyle}
            className="max-h-[460px] w-auto object-contain cursor-grab active:cursor-grabbing rounded-lg select-none"
          />
        </div>
      </div>
    </div>
  );
};

