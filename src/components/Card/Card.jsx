import "./Card.css";

// ================= ini latihan sendiri ===============

// const Card = ({nama, angka}) => {
//   return (
//    <div className="card-header">
//     <div className="isi">
//         <h4>{nama}</h4>
//         <h1> {angka}<small>/month</small></h1>
//     </div>

//     <ul>
//         <li>AI advisor for a day</li>
//         <li>2 auto tracking</li>
//         <li>7 day transcation clearning</li>
//         <li>24/7 Customer support</li>
//     </ul>
//        <div className="bawah" >
//     <button>Purschase plan</button>

//        </div>

//     </div>

//   );
// };

// export default Card;

// ==================================

const Card = ({
  title,
  price,
  benefit1,
  benefit2,
  benefit3,
  benefit4,
  isPopuler = false,
}) => {
  return (
    <div className={`card ${isPopuler ? "card-popular" : ""}`}>
      <div className={`card-header ${isPopuler ? "card-popular" : ""}`}>
        <h3>
          {title}
          <span className={`${isPopuler ? "badge-popular" : ""}`}>
            {isPopuler ? "Populer" : ""}
          </span>
        </h3>
        <h1>{price}</h1>
      </div>

      <div className="card-body">
        <ul>
          <li>{benefit1}</li>
          <li>{benefit2}</li>
          <li>{benefit3}</li>
          <li>{benefit4}</li>
        </ul>
        <button className={`btn ${isPopuler ? "btn-popular" : ""}`}>Purchase Plan</button>
      </div>
    </div>
  );
};

export default Card;
