
import React from "react";
import "./Experience.css";

const customers = [
  { name: "Alexander Ivanov", stars: 5, photo: "men/32", review: "Amazing food and beautiful atmosphere. The service was excellent. I will definitely visit again!" },
  { name: "Anastasia Petrova", stars: 4, photo: "women/44", review: "The food was delicious and the restaurant looked lovely. A wonderful place for dinner." },
  { name: "Dmitry Sokolov", stars: 3, photo: "men/75", review: "Good food and friendly staff. I enjoyed the experience and would love to visit again." },
  { name: "Sofia Mikhailova", stars: 2, photo: "women/68", review: "The desserts were lovely, but the service could be faster. Overall, a pleasant place." },
  { name: "Nikolai Volkov", stars: 1, photo: "men/11", review: "The atmosphere was nice, but my experience could have been better. I hope to see improvements." }
];

function Experience() {
  return (
    <div className="experience">
      <h1>Guest <span>Experiences</span></h1>
      <p className="subtitle">Beautiful moments, wonderful flavours.</p>

      <div className="cards">
        {customers.map((c) => (
          <div className="card" key={c.name}>
            <img src={`https://randomuser.me/api/portraits/${c.photo}.jpg`} alt={c.name} />
            <h2>{c.name}</h2>
            <div className="stars">
              {"★".repeat(c.stars)}<span>{"★".repeat(5-c.stars)}</span>
            </div>
            <p>{c.review}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experience;
