import { useState, useEffect } from "react";
import WSSSlide from "./WSSSlide";

const initialTeam = [
  {
    picture: "/studio/img/hugo.jpg",
    name: "Hugo Simon",
    description: "At WeShre Studio, our team brings together creative UI/UX designers and skilled front-end and back-end developers."
  },
  {
    picture: "/studio/img/christophe.jpg",
    name: "Christophe Leroy",
    description: "Le meilleur, en toute humilité"
  },
  {
    picture: "/studio/img/dummies/profilepic02.jpg",
    name: "Julien Leclercq",
    description: "CTO@Weshre"
  },
  {
    picture: "/studio/img/dummies/profilepic03.jpg",
    name: "Barnabé",
    description: "Pas sûr que ce soit lui mais BG quand même"
  }
];

export default function WSSSlider() {
  const [team, setTeam] = useState(initialTeam);
  const [isPaused, setIsPaused] = useState(false);

  const rotateTeam = () => {
    const newTeam = [...team];
    const firstElement = newTeam.shift();
    if (firstElement) {
      newTeam.push(firstElement);
    }
    setTeam(newTeam);
  };

  const handleMemberClick = (index: number) => {
    if (index === 0) return; 
    
    let newTeam = [...team];
    for (let i = 0; i < index; i++) {
      const firstElement = newTeam.shift();
      if (firstElement) {
        newTeam.push(firstElement);
      }
    }
    
    setTeam(newTeam);
  };


  useEffect(() => {

    let interval: NodeJS.Timeout | null = null;
    
    if (!isPaused) {
      interval = setInterval(() => {
        rotateTeam();
      }, 8000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [team, isPaused]);

  return (
    <div className="slider" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
      {team.map((member, index) => (
        <WSSSlide 
          key={member.name}
          i={index} 
          member={member}
          onClick={() => handleMemberClick(index)}
        />
      ))}
    </div>
  );
}