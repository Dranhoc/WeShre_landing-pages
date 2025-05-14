import { ReactSVG } from "react-svg";
import { useRef } from "react";
import { useScrollAnimation } from "@repo/hooks/useScrollAnimation";
import { baseURL } from "@/App";

export default function WSSContact(){

    const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({
      threshold: 0.5,
      delay: 100
    });
    const { ref : ref2, isVisible : isVisible2 } = useScrollAnimation<HTMLDivElement>({
      threshold: 0.5,
      delay: 100
    });

    const textareaRef = useRef<HTMLTextAreaElement>(null);
  
    const handleInput = () => {
      const textarea = textareaRef.current;
      if (textarea) {
        textarea.style.height = "auto";
        textarea.style.height = textarea.scrollHeight + "px"; 
      }
    };


  return(
    <section id="contact" className="s-contact my-100 lg:my-200">
      <h3 ref={ref} className={`${isVisible ? 'animate-from-bottom' : 'opacity-0'}`}>Let's discuss your project</h3>
      <div className={`separator ${isVisible ? 'animate-from-bottom--px' : 'opacity-0'}`}></div>

      <div className="s-contact__content">

        <div className="s-contact__text">
          <p>
            If you have a question, need support, or just want to say hello, feel free to drop us an email below.
            But if you're reaching out about a new project, go ahead and fill out the form and we'll get back to you with details on how we can bring your idea to life.
          </p> 
          <a href="mailto:hello@weshre.studio.com" className="">
            <ReactSVG src={`${baseURL}/svg/big-arrow.svg`} />
            hello@weshre.studio.com
          </a>           
          <ul>
            <li>WeShre SRL</li>
            <li>Rue des acacias 19, 4000 Liège,</li>
            <li>Belgique </li>
          </ul>
        </div>

        <div className="s-contact__form">
          <h4>Get in touch</h4>
          <form action="submit">
            <div className="form-row" ref={ref2}>
              <input type="text" placeholder="Your name*" id="name"  className={`${isVisible2 ? 'animate-from-bottom' : 'opacity-0'}`}/>
              <input type="text" placeholder="Your email*" id="email" className={`${isVisible2 ? 'animate-from-bottom' : 'opacity-0'}`}/>
            </div>
            <textarea className={`${isVisible2 ? 'animate-from-bottom--px' : 'opacity-0'}`}
              name="message" id="message" placeholder="Your message*"
              ref={textareaRef}
              onInput={handleInput}
              rows={1}>
            </textarea>
            <div className="flex gap-10 items-center">
              <input type="checkbox" name="policy" id="policy"/>
              <span className="text-12 sm:text-16 lg:text-[24px]">I accept the <a href="" target="_blank" className="link">privacy policy</a></span>
            </div>
            <button
              className="btn-studio ml-auto mt-70">
              <span>Submit</span>
              <ReactSVG src={`${baseURL}/svg/double-chevron-right.svg`} />
            </button>
          </form>
          
        </div>

      </div>

    </section>
  )
}