const features = [
  {
    img : '/img/feature-1.png',
    title:'Feature 0', 
    text:'Text 0'
  },
  {
    img : '/img/feature-1.png', 
    title:'Feature 1', 
    text:'Text 1'
  },
  {
    img : '/img/feature-1.png', 
    title:'Easily connect with friends and follow your favourite organizers', 
    text:"WeShre is more than just events – it’s about staying connected to the people and organizers who inspire you. Follow your friends and favorite creators to see the events they're attending, hosting, or loving. Your feed evolves with your social circle, keeping you in the loop and helping you discover new experiences through the people you trust. Whether you're planning ahead or looking for something spontaneous, WeShre brings your community closer—one event at a time."
  }
]

export default function DiscoverFeature({ index }: { index: number }) {
  return (
    <>
      <div className="s-discover__feature">
        <img src={features[index].img} alt="" loading="lazy" />
        <div className="s-discover__content">
          <h5>{features[index].title}</h5>
          <p>{features[index].text}</p>
        </div>
      </div>
    </>
  );
}