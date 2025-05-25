
import './SingleCard.css';

const SingleCard = ({ card, handleCardClick ,flipped ,disabled}) => {
  const handleOnClick = () => {
   if(!disabled){
     handleCardClick(card);
   }
   
  }

  return (
    <div className="card ">
      <div className={flipped?"flipped":""}>
        <img className="front" src={card.src} alt="card front" />
        <img className="back" src="/img/cover.png" alt="card back" onClick={handleOnClick}   />
      </div>
    </div>
  );
}

export default SingleCard;
