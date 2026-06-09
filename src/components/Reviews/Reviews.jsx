import React, { useEffect, useState } from "react";
import scss from "./Reviews.module.scss";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);

  useEffect(() => {
    const storedReviews = JSON.parse(localStorage.getItem("reviews")) || [];

    setReviews(storedReviews);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      alert("Бардык талааларды толтуруңуз!");
      return;
    }

    const newReview = {
      id: Date.now(),
      name,
      comment,
      rating,
      date: new Date().toLocaleDateString(),
    };

    const updatedReviews = [newReview, ...reviews];

    setReviews(updatedReviews);

    localStorage.setItem("reviews", JSON.stringify(updatedReviews));

    setName("");
    setComment("");
    setRating(5);
  };

  const deleteReview = (id) => {
    const filtered = reviews.filter((item) => item.id !== id);

    setReviews(filtered);

    localStorage.setItem("reviews", JSON.stringify(filtered));
  };

  return (
    <section className={scss.reviews}>
      <div className={scss.container}>
        <h2>Customer Reviews</h2>

        <form onSubmit={handleSubmit} className={scss.form}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            placeholder="Write your review..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            <option value="5">⭐⭐⭐⭐⭐</option>
            <option value="4">⭐⭐⭐⭐</option>
            <option value="3">⭐⭐⭐</option>
            <option value="2">⭐⭐</option>
            <option value="1">⭐</option>
          </select>

          <button type="submit">Leave Review</button>
        </form>

        <div className={scss.cards}>
          {reviews.map((item) => (
            <div key={item.id} className={scss.card}>
              <div className={scss.top}>
                <h3>{item.name}</h3>
                <button onClick={() => deleteReview(item.id)}>×</button>
              </div>

              <span className={scss.rating}>{"⭐".repeat(item.rating)}</span>

              <p>{item.comment}</p>

              <small>{item.date}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
