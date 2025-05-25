import Feature1 from '/src/assets/images/feature-1.png?w=250;350;&format=webp&quality=90&as=srcset&imagetools';
import Feature2 from '/src/assets/images/feature-1.png?w=250;350;&format=webp&quality=90&as=srcset&imagetools';
import Feature3 from '/src/assets/images/feature-1.png?w=250;350;&format=webp&quality=90&as=srcset&imagetools';


const features = [
  {
    img : Feature1,
    title:'Lorem ipsum dolor sit, amet consectetur adipisicing elit.', 
    text:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero neque consequatur, ad et dignissimos officia ea necessitatibus quod rerum quibusdam! Tenetur fugit asperiores neque, commodi, atque tempora cupiditate non vero sint maxime architecto deserunt unde.'
  },
  {
    img : Feature2, 
    title:'Lorem ipsum dolor sit amet consectetur.', 
    text:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda vel, maiores libero sit quaerat voluptates mollitia! Voluptatum fuga excepturi itaque corrupti vero ullam facere beatae in inventore hic! Vel distinctio unde reiciendis, tempore quis totam. Cumque magnam doloremque cum natus.'
  },
  {
    img : Feature3, 
    title:'Easily connect with friends and follow your favourite organizers', 
    text:"WeShre is more than just events – it’s about staying connected to the people and organizers who inspire you. Follow your friends and favorite creators to see the events they're attending, hosting, or loving. Your feed evolves with your social circle, keeping you in the loop and helping you discover new experiences through the people you trust. Whether you're planning ahead or looking for something spontaneous, WeShre brings your community closer—one event at a time."
  }
]

export default function DiscoverFeature({ index }: { index: number }) {
  return (
    <>
    
      <div className="s-discover__feature">
        <img srcSet={features[index].img} alt="" loading="lazy" />
        <div className="s-discover__content">
          <h4>{features[index].title}</h4>
          <p>{features[index].text}</p>
        </div>
      </div>
    </>
  );
}