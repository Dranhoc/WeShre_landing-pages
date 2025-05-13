interface TeamMember {
  picture: string;
  name: string;
  description: string;
}

interface WSSSlideProps {
  i: number;
  member: TeamMember;
  onClick: () => void;
}

export default function WSSSlide({ i, member, onClick }: WSSSlideProps) {
  return (
    <div className={`slide slide-${i} cursor-pointer`}>
      <img 
        src={member.picture} 
        alt={member.name} 
        onClick={onClick}
      />
      <div className="description">
        <h4>{member.name}</h4>
        <p>{member.description}</p>
      </div>
    </div>
  );
}