import { useEffect, useState } from 'react';

type ImageWithAnimationProps = {
  srcSet: string;
  trigger: string;
  figureClassName?: string;
  imgClassName?: string;
  animateInClass?: string;  
  animateOutClass?: string;
  outTiming?: number;  
};

export default function ImageWithanimate({
  srcSet,
  trigger,
  figureClassName = '',
  imgClassName = '',
  animateInClass = 'fade-in',   
  animateOutClass = 'fade-out', 
  outTiming = 300,
}: ImageWithAnimationProps) {
  const [currentSrcSet, setCurrentSrcSet] = useState(srcSet);
  const [animationClass, setAnimationClass] = useState(animateInClass);

  useEffect(() => {
    setAnimationClass(animateOutClass);
    const timeout = setTimeout(() => {
      setCurrentSrcSet(srcSet);
      setAnimationClass(animateInClass);
    }, outTiming); 

    return () => clearTimeout(timeout);
  }, [trigger, srcSet, animateInClass, animateOutClass]);

  return (
    <figure className={figureClassName}>
      <img
        srcSet={currentSrcSet}
        alt=""
        role="presentation"
        loading="lazy"
        className={`${animationClass} ${imgClassName}`}
      />
    </figure>
  );
}
