import React, { useState, useRef, useEffect, useCallback } from 'react';
import { CardDetails, EventType } from '../types';
import { DownloadIcon } from './icons';

interface CardPreviewProps {
  details: CardDetails;
  backgroundImage?: string;
  templateId?: 'classic';
  eventType: EventType;
}

interface TextElement {
    id: keyof CardDetails;
    content: string;
    position: { x: number, y: number };
    font: string;
    color: string;
    fontSize: string;
    textAlign: 'center' | 'left' | 'right';
    fontWeight: string;
    textShadow: string;
}

const FONT_OPTIONS = [
    { name: 'Playful', family: "'Lobster', cursive" },
    { name: 'Elegant', family: "'Playfair Display', serif" },
    { name: 'Modern', family: "'Roboto', sans-serif" },
];

const DraggableTextEditor: React.FC<{
    element: TextElement,
    onUpdate: (id: keyof CardDetails, newStyles: Partial<TextElement>) => void,
    containerRef: React.RefObject<HTMLDivElement>,
}> = ({ element, onUpdate, containerRef }) => {
    const [isDragging, setIsDragging] = useState(false);
    const offset = useRef({ x: 0, y: 0 });
    const ref = useRef<HTMLDivElement>(null);
    
    const onMouseDown = (e: React.MouseEvent) => {
        if (!ref.current || !containerRef.current) return;
        setIsDragging(true);
        const rect = ref.current.getBoundingClientRect();
        offset.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        };
        e.stopPropagation();
    };

    const onMouseMove = useCallback((e: MouseEvent) => {
        if (!isDragging || !containerRef.current || !ref.current) return;
        const containerRect = containerRef.current.getBoundingClientRect();
        
        // Calculate new position relative to the container
        let newX = e.clientX - containerRect.left - offset.current.x;
        let newY = e.clientY - containerRect.top - offset.current.y;
        
        // Constrain movement within the container
        newX = Math.max(0, Math.min(newX, containerRect.width - ref.current.offsetWidth));
        newY = Math.max(0, Math.min(newY, containerRect.height - ref.current.offsetHeight));

        onUpdate(element.id, { position: { x: newX, y: newY } });
    }, [isDragging, onUpdate, element.id, containerRef]);

    const onMouseUp = useCallback(() => {
        setIsDragging(false);
    }, []);

    useEffect(() => {
        if (isDragging) {
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        } else {
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        }
        return () => {
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        };
    }, [isDragging, onMouseMove, onMouseUp]);
    
    return (
        <div
            ref={ref}
            onMouseDown={onMouseDown}
            style={{
                position: 'absolute',
                left: `${element.position.x}px`,
                top: `${element.position.y}px`,
                fontFamily: element.font,
                color: element.color,
                fontSize: element.fontSize,
                textAlign: element.textAlign,
                fontWeight: element.fontWeight,
                textShadow: element.textShadow,
                cursor: isDragging ? 'grabbing' : 'grab',
                padding: '4px 8px',
                borderRadius: '4px',
                transition: 'box-shadow 0.2s, background-color 0.2s',
                backgroundColor: isDragging ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                boxShadow: isDragging ? '0 0 15px rgba(0,0,0,0.3)' : 'none',
                width: '90%',
                marginLeft: '5%',
                boxSizing: 'border-box'
            }}
             className="select-none"
        >
            {element.content}
        </div>
    );
};


const CardPreview: React.FC<CardPreviewProps> = ({ details, backgroundImage, templateId, eventType }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeElementId, setActiveElementId] = useState<keyof CardDetails | null>(null);

  const getInitialStyles = (isDarkBg: boolean): Record<keyof CardDetails, TextElement> => {
    const textColor = isDarkBg ? '#FFFFFF' : '#333333';
    const shadow = isDarkBg ? '2px 2px 8px rgba(0,0,0,0.7)' : '1px 1px 3px rgba(0,0,0,0.2)';
    
    return {
      title: { id: 'title', content: details.title, position: { x: 0, y: 80 }, font: FONT_OPTIONS[1].family, color: textColor, fontSize: '2.75rem', textAlign: 'center', fontWeight: 'bold', textShadow: shadow },
      date: { id: 'date', content: details.date, position: { x: 0, y: 260 }, font: FONT_OPTIONS[2].family, color: textColor, fontSize: '1.25rem', textAlign: 'center', fontWeight: 'normal', textShadow: shadow },
      venue: { id: 'venue', content: details.venue, position: { x: 0, y: 290 }, font: FONT_OPTIONS[2].family, color: textColor, fontSize: '1.1rem', textAlign: 'center', fontWeight: 'normal', textShadow: shadow },
      message: { id: 'message', content: details.message, position: { x: 0, y: 400 }, font: FONT_OPTIONS[0].family, color: textColor, fontSize: '1.2rem', textAlign: 'center', fontWeight: 'normal', textShadow: shadow },
    };
  };

  const isDarkBackground = (): boolean => {
    if (backgroundImage) return true; // Assume AI images have varied colors, so white text is safer.
    if (templateId === 'classic') {
      return eventType === 'birthday' || eventType === 'funeral';
    }
    return true;
  };

  const [elements, setElements] = useState(getInitialStyles(isDarkBackground()));

  const handleUpdateElement = (id: keyof CardDetails, newStyles: Partial<TextElement>) => {
    setElements(prev => ({...prev, [id]: {...prev[id], ...newStyles}}))
  }

  const handleExport = () => {
    setActiveElementId(null);
    setTimeout(() => {
       if (!cardRef.current) return;
       alert(
        "Export functionality would be implemented here using a library like 'html-to-image' or 'dom-to-image-more' to capture the div with the ref.\n\nExample: \nimport { toPng } from 'html-to-image';\ntoPng(cardRef.current).then(dataUrl => { ... });"
       );
    }, 100);
  };
  
  let templateClasses = '';
  if (templateId === 'classic') {
    switch (eventType) {
      case 'birthday': templateClasses = 'bg-gradient-to-br from-yellow-400 to-orange-500'; break;
      case 'wedding': templateClasses = 'bg-gradient-to-br from-pink-200 to-rose-300'; break;
      case 'babyShower': templateClasses = 'bg-gradient-to-br from-sky-200 to-blue-300'; break;
      case 'funeral': templateClasses = 'bg-gradient-to-br from-slate-300 to-gray-400'; break;
      default: templateClasses = 'bg-gray-700';
    }
  }

  const cardStyle = backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {};
  const cardClassName = `relative w-full aspect-[9/16] rounded-2xl shadow-lg overflow-hidden ${!backgroundImage ? templateClasses : ''}`;
  
  const activeElement = activeElementId ? elements[activeElementId] : null;

  return (
    <div>
        <div ref={cardRef} style={cardStyle} className={cardClassName + ' bg-cover bg-center'} onClick={() => setActiveElementId(null)}>
            {backgroundImage && <div className="absolute inset-0 bg-black bg-opacity-20"></div>}
            
            {Object.values(elements).map(el => (
                 el.content && <div key={el.id} onClick={(e) => {e.stopPropagation(); setActiveElementId(el.id);}}>
                    <DraggableTextEditor element={el} onUpdate={handleUpdateElement} containerRef={cardRef} />
                 </div>
            ))}
            
            {activeElement && (
                <div className="absolute bottom-2 left-2 right-2 z-20 bg-white/80 backdrop-blur-sm p-2 rounded-lg shadow-lg flex items-center justify-between gap-2" onClick={e => e.stopPropagation()}>
                    <div className="flex items-center gap-2">
                        <label htmlFor="fontColor" className="text-xs font-semibold text-slate-600">Color:</label>
                        <input 
                            type="color" 
                            id="fontColor"
                            value={activeElement.color}
                            onChange={(e) => handleUpdateElement(activeElement.id, { color: e.target.value })}
                            className="w-8 h-8 p-0 border-none rounded cursor-pointer bg-transparent"
                         />
                    </div>
                     <div className="flex items-center gap-2">
                         <label htmlFor="fontFamily" className="text-xs font-semibold text-slate-600">Font:</label>
                         <select
                            id="fontFamily"
                            value={activeElement.font}
                            onChange={(e) => handleUpdateElement(activeElement.id, {font: e.target.value})}
                            className="text-xs bg-white border border-slate-300 rounded px-2 py-1"
                         >
                             {FONT_OPTIONS.map(font => <option key={font.name} value={font.family} style={{fontFamily: font.family}}>{font.name}</option>)}
                         </select>
                     </div>
                </div>
            )}
        </div>
        <button
            onClick={handleExport}
            className="mt-4 w-full inline-flex justify-center items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
        >
            <DownloadIcon />
            Download
        </button>
    </div>
  );
};

export default CardPreview;