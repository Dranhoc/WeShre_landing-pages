import React, { useState, useRef, useEffect } from 'react';

interface ImageData {
  url: string;
  name: string;
  description: string;
}


const images: ImageData[] = [
  { url: '/studio/img/hugo.jpg', name: 'Image 1', description: '' },
  { url: '/studio/img/christophe.jpg', name: 'Image 2', description: '' },
  { url: '/studio/img/dummies/profilepic02.jpg', name: 'Image 3', description: '' },
  { url: '/studio/img/dummies/profilepic03.jpg', name: 'Image 4', description: '' },
  { url: '/studio/img/hugo.jpg', name: 'Image 5', description: '' },
  { url: '/studio/img/christophe.jpg', name: 'Image 6', description: '' },
  { url: '/studio/img/dummies/profilepic02.jpg', name: 'Image 7', description: '' },
  { url: '/studio/img/dummies/profilepic03.jpg', name: 'Image 8', description: '' },
];

const getResponsiveConfig = () => {
  const width = window.innerWidth;
  
  if (width < 768) { 
    return {
      widths: [30, 60, 30, 0, 0, 0, 0, 0], 
      gap: 2,
      startLeft: -25
    };
  } else if (width < 1024) {
    return {
      widths: [25, 50, 25, 20, 0, 0, 0, 0],
      gap: 1.5,
      startLeft: -20
    };
  } else if (width < 1440) { 
    return {
      widths: [20, 40, 25, 15, 15, 0, 0, 0],
      gap: 1,
      startLeft: -18
    };
  } else { 
    return {
      widths: [20, 40, 20, 15, 15, 15, 15, 15],
      gap: 1,
      startLeft: -16
    };
  }
};

// Fonction pour calculer les positions left automatiquement
const calculateZones = (config: ReturnType<typeof getResponsiveConfig>) => {
  const zones = [];
  let currentLeft = config.startLeft;
  
  config.widths.forEach((width, index) => {
    zones.push({
      width,
      left: currentLeft
    });
    currentLeft += width + config.gap;
  });
  
  return zones;
};

interface ImagePosition {
  imageIndex: number;
  zoneIndex: number;
  isTransitioning: boolean;
}

const ImageSlider: React.FC = () => {
  const [config, setConfig] = useState(getResponsiveConfig());
  const [zones, setZones] = useState(calculateZones(config));
  
  const visibleCount = config.widths.filter(w => w > 0).length;
  
  const [imagePositions, setImagePositions] = useState<ImagePosition[]>(
    images.map((_, index) => ({
      imageIndex: index,
      zoneIndex: index,
      isTransitioning: false
    }))
  );
  
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      const newConfig = getResponsiveConfig();
      setConfig(newConfig);
      setZones(calculateZones(newConfig));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isDragging) {
        handleNext();
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isDragging]);

  const handleNext = () => {
    setImagePositions(prev => prev.map(pos => ({
      ...pos,
      zoneIndex: (pos.zoneIndex - 1 + 8) % 8,
      isTransitioning: true
    })));
  };

  const handlePrev = () => {
    setImagePositions(prev => prev.map(pos => ({
      ...pos,
      zoneIndex: (pos.zoneIndex + 1) % 8,
      isTransitioning: true
    })));
  };

  const handleStart = (clientX: number) => {
    setIsDragging(true);
    setStartX(clientX);
    setDragOffset(0);
  };

  const handleMove = (clientX: number) => {
    if (!isDragging) return;
    const diff = startX - clientX;
    setDragOffset(-diff);
  };

  const handleEnd = () => {
    if (!isDragging) return;
    
    const threshold = window.innerWidth < 768 ? 30 : 50;
    
    if (dragOffset < -threshold) {
      handlePrev();
    } else if (dragOffset > threshold) {
      handleNext();
    }
    
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleStart(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    e.preventDefault();
    handleMove(e.clientX);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    e.preventDefault();
    handleEnd();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    handleStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    handleEnd();
  };

  const handleMouseLeave = () => {
    handleEnd();
  };

  const handleImageClick = (clickedPosition: ImagePosition) => {
    if (isDragging) return;
    
    const targetZoneIndex = 1;
    const currentZone = clickedPosition.zoneIndex;
    
    const steps = (currentZone - targetZoneIndex + 8) % 8;
    
    for (let i = 0; i < steps; i++) {
      setTimeout(() => {
        handleNext();
      }, i * 100);
    }
  };

  return (
    <div className="relative w-full h-screen max-h-[1000px]">
      <div className="h-full relative overflow-hidden">
        <div 
          ref={containerRef}
          className="relative h-full cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="absolute top-10 left-0 w-full h-full">
            {imagePositions.map((position) => {
              const zone = zones[position.zoneIndex];
              const image = images[position.imageIndex];
              const isVisible = position.zoneIndex < visibleCount;
              
              return (
                <div
                  key={position.imageIndex}
                  className="absolute transition-all duration-500 ease-out cursor-pointer"
                  style={{
                    left: `${zone.left}vw`,
                    width: `${zone.width}vw`,
                    aspectRatio: '625/693',
                    transform: `translateX(${dragOffset * 0.5}px)`,
                    opacity: isVisible && zone.width > 0 ? 1 : 0,
                    visibility: isVisible && zone.width > 0 ? 'visible' : 'hidden',
                  }}
                  onClick={() => handleImageClick(position)}
                >
                  <img
                    src={image.url}
                    alt={image.name}
                    className="w-full h-full object-cover object-top"
                    draggable={false}
                  />
                  
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;