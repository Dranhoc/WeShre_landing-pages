import { Helmet } from 'react-helmet-async'
import { ReactSVG } from 'react-svg';
import Contact from '@/pages/components/contact/Contact'
import { useState } from 'react';
import BGHero from '/src/assets/images/background-hero-2.png?w=250;800;1200;1600;2400&format=webp&quality=90&as=srcset&imagetools';
import SubscriptionPlan from './components/SubscriptionPlan';
import CommunityPlan from './components/CommunityPlan';

type SubscriptionPlan = 'Freemium' | 'Basic' | 'Intermediate' | 'Professional';
type Fee = '0,35€ + 5%' | '0,35€ + 4%' | '0,35€ + 3.5%' | '0,35€ + 3%';
type AttendeesFee = true | false ;

const subscriptionOptions: { plan: SubscriptionPlan; fee: Fee }[] = [
  { plan: 'Freemium', fee: '0,35€ + 5%' },
  { plan: 'Basic', fee: '0,35€ + 4%' },
  { plan: 'Intermediate', fee: '0,35€ + 3.5%' },
  { plan: 'Professional', fee: '0,35€ + 3%' },
];

const attendeesOptions: { label: string; value: boolean }[] = [
  { label: 'Attendees pay the fees', value: true },
  { label: 'Organizer pays the fees', value: false },
];

export default function Pricing(){

  const [subscriptionPlan, setSubscriptionPlan] = useState<SubscriptionPlan>('Freemium');
  const [feePlan, setFee] = useState<Fee>('0,35€ + 5%');
  const [showOptions, setShowOptions] = useState(false);
  const [attendeesPayFee, setAttendeesPayFee] = useState<AttendeesFee>(true);
  const [showAttendeesOptions, setShowAttendeesOptions] = useState(false);

  const [price, setPrice] = useState(0);
  const [tickets, setTickets] = useState(0);

  const toggleItemActive = (event: React.MouseEvent<HTMLElement>) => {
    const target = event.currentTarget;
    const parent = target.parentElement;

    if (parent) {
      parent.classList.toggle('active');
    }
  };

  const handleMainButtonClick = (event: React.MouseEvent<HTMLElement>) => {
    setShowOptions((prev) => !prev);
    toggleItemActive(event);
  };

  const handleOptionClick = (plan: SubscriptionPlan, fee: Fee, event: React.MouseEvent<HTMLElement>) => {
    setSubscriptionPlan(plan);
    setFee(fee);
    setShowOptions(false);
    toggleItemActive(event);
  };

  const handleAttendeesMainButtonClick = (event: React.MouseEvent<HTMLElement>) => {
    setShowAttendeesOptions(prev => !prev);
    toggleItemActive(event);
  };

  const handleAttendeesOptionClick = (value: boolean, event: React.MouseEvent<HTMLElement>) => {
    setAttendeesPayFee(value);
    setShowAttendeesOptions(false);
    toggleItemActive(event);
  };

  const parseFee = (fee: Fee) => {
    const fixed = 0.35;
    const percentage = parseFloat(fee.match(/(\d+)%/)?.[1] || '0');
    return { fixed, percentage };
  };

  const formatPrice = (price: number) => {
    if (price % 1 !== 0) {
      if (price % 1 === 0.5) {
        return price.toFixed(1);
      }
      return parseFloat(price.toFixed(2)).toString();
    }
    return price.toString();
    };
  
  const { fixed, percentage } = parseFee(feePlan);
  const feePerTicket = fixed + (price * (percentage / 100));
  const totalFees = feePerTicket * tickets;

  const ticketFinalPrice = attendeesPayFee ? (price + feePerTicket) : price;
  const gross = ticketFinalPrice * tickets;
  const organizerCost = attendeesPayFee ? 0 : totalFees;
  const payout = attendeesPayFee ? gross : (price * tickets - totalFees);

  return (
    <>

      <Helmet>
        <title>WeShre - Pricing</title>
        <meta name="description" content="WeShre app - The 360° social event platform : all you need in one place to find, create and manage events & communities " />
        <meta property="og:title" content="Discover WeShre : Pricing" />
      </Helmet>

      <main className="m-pricing">

        <section className='s-pricing'>
          <div className="title">
            <h1 className='title-small mb-40 md:mb-60 lg:mb-80'>Pricing</h1>
            <h2>Transparent pricing that works for you! Simple. Fair. No hidden fees.</h2>
          </div>

          <span className='block font-extrabold text-50 h-50 mt-20 xl:mt-0 xl:text-[170px] xl:h-150'>*</span>
          <div  className='flex flex-col sm:flex-row sm:items-center sm:gap-20'>
            <span className='block text-neg-4-[50px] md:text-neg-4-80 xl:text-neg-4-[150px] leading-[1]'>0,35 + 5%</span>
            <div>
              <span className='block text-neg-4-40 md:text-neg-4-50 xl:text-neg-4-60 font-bold leading-[1]'>Per ticket</span>
              <span className='block'>(incl. taxes)</span>
            </div>
          </div>
            
          <p className='mt-40 lg:mt-60 xl:mt-80 mb-20'><span className="text-white font-bold">* </span>Depending on your subcription, fee can drop down to 0,35 + 3%</p>  
        </section>

        <section className='s-hero-text s-hero-text--small'>
          <h3>At WeShre, we believe in empowering creators - not surprising them with costs. That's why our pricing is refreshingly straightforward, with everything you need to run an amazing event included</h3>
          <img srcSet={BGHero} alt="" role="presentation" loading='lazy' />
        </section>

        <section id="fees" className='s-calculate'>

          <div className="s-calculate__form">
            <h4 className='title-small-3'>Calculate your earnings</h4>

              <div className="s-calculate__item">
                <button className="btn-plan" onClick={handleMainButtonClick}> 
                  {subscriptionPlan} <ReactSVG src="/svg/chevron-down.svg"/>
                </button>
                {showOptions &&
                  subscriptionOptions
                    .filter((option) => option.plan !== subscriptionPlan)
                    .map(({ plan, fee }) => (
                      <button key={plan} onClick={(e) => handleOptionClick(plan, fee, e)}>
                        {plan}
                      </button>
                    ))}
                </div>
              <div className="s-calculate__item s-calculate__item--double">
                <div className="input-price">
                  <label htmlFor="price">Price per ticket :</label>
                  <input type="number" placeholder="0" name="price" onChange={(e) => setPrice(Number(e.target.value))}/>
                </div>

                {/* <ReactSVG src="/svg/closeX.svg" />  */}
                <div className="input-tickets">
                  <label htmlFor="tickets">N° of tickets sold :</label>
                  <input type="number" placeholder="0" name="tickets" onChange={(e) => setTickets(Number(e.target.value))}/>
                </div>
              </div>  
              <div className="s-calculate__item s-calculate__item--wide">
                <div>{feePlan}</div>
              </div>  
              <div className="s-calculate__item s-calculate__item--wide">
                <button className="btn-attendees" onClick={handleAttendeesMainButtonClick}>
                  {attendeesPayFee ? 'Attendees pay the fees' : 'Organizer pays the fees'} 
                  <ReactSVG src="/svg/chevron-down.svg" />
                </button>
              {showAttendeesOptions && attendeesOptions
                .filter(opt => opt.value !== attendeesPayFee)
                .map(({ label, value }) => (
                  <button key={label} onClick={(e) => handleAttendeesOptionClick(value, e)}>
                    {label}
                  </button>
                  ))}
              </div>  
          </div>

            <div className="s-calculate__total">
              <h4 className='title-small-3'>Estimated payout </h4>
              <ul className="total">
                <li>
                  Price per ticket (incl. fees): 
                   <strong> {formatPrice(ticketFinalPrice)}€</strong>
                </li>
                <li>
                  Organizer cost: 
                   <strong> {formatPrice(organizerCost)}€</strong>
                </li>
                <li>
                  Total payout: 
                   <strong><span className='total-payout custom-scrollbar'>{formatPrice(payout)}€</span></strong>
                </li>
              </ul>
            </div>
            

        </section>   

        <SubscriptionPlan />
        <CommunityPlan />

        <Contact />
        

      </main>
    </>
  );
}