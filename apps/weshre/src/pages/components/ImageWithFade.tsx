// import { useEffect, useState } from "react";

// type ImageWithFadeProps = {
//   srcSet: string;
//   alt?: string;
//   trigger: string;
//   figureClassName?: string;
//   imgClassName?: string;
// };

// export default function ImageWithFade({
//   srcSet,
//   alt = "",
//   trigger,
//   figureClassName = "",
//   imgClassName = "",
// }: ImageWithFadeProps) {
//   const [animationClass, setAnimationClass] = useState("animate-in");

//   useEffect(() => {
//     setAnimationClass("animate-out");
//     const timeout = setTimeout(() => {
//       setAnimationClass("animate-in");
//     }, 10); 
//     return () => clearTimeout(timeout);
//   }, [trigger]);

//   return (
//     <figure className={`${animationClass} ${figureClassName}`}>
//       <img
//         srcSet={srcSet}
//         alt={alt}
//         loading="lazy"
//         role="presentation"
//         className={`${animationClass} ${imgClassName}`}
//       />
//     </figure>
//   );
// }

import { useEffect, useState } from "react";

type ImageWithFadeProps = {
  srcSet: string;
  alt?: string;
  trigger: string;
  figureClassName?: string;
  imgClassName?: string;
};

export default function ImageWithFade({
  srcSet,
  alt = "",
  trigger,
  figureClassName = "",
  imgClassName = "",
}: ImageWithFadeProps) {
  const [visibleImage, setVisibleImage] = useState(srcSet);
  const [fadeState, setFadeState] = useState<"fade-in" | "fade-out">("fade-in");

  useEffect(() => {
    if (srcSet !== visibleImage) {
      setFadeState("fade-out");

      const timeout = setTimeout(() => {
        setVisibleImage(srcSet);
        setFadeState("fade-in");
      }, 300); // durée de fade-out (doit matcher le CSS)

      return () => clearTimeout(timeout);
    }
  }, [srcSet, trigger]);

  return (
    <figure className={`${fadeState} ${figureClassName}`}>
      <img
        srcSet={visibleImage}
        alt={alt}
        loading="lazy"
        role="presentation"
        className={imgClassName}
      />
    </figure>
  );
}
