'use client';
import { useState } from 'react';
import styles from './BookCard.module.css';

interface Review { id: number; content: string; }
interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
}

export default function BookCard({ book }: { book: Book }) {
  const [expanded, setExpanded] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState('');

  const preview = book.description.length > 200
    ? book.description.slice(0, 200) + '...'
    : book.description;

  const addReview = () => {
    if (!newReview.trim()) return;
    setReviews([...reviews, { id: Date.now(), content: newReview }]);
    setNewReview('');
  };

  const deleteReview = (id: number) => {
    setReviews(reviews.filter(r => r.id !== id));
  };

  return (
    <div className={styles.card}>
      <h3>{book.title}</h3>
      <p className={styles.author}>by {book.author}</p>
      <p>
        {expanded ? book.description : preview}
        {book.description.length > 200 && (
          <button className={styles.toggle} onClick={() => setExpanded(!expanded)}>
            {expanded ? ' Read Less' : ' Read More'}
          </button>
        )}
      </p>

      <div className={styles.comments}>
        <h4>Reviews</h4>
        <textarea
          className={styles.textarea}
          value={newReview}
          onChange={e => setNewReview(e.target.value)}
          placeholder="Write a review..."
        />
        <button className={styles.addButton} onClick={addReview}>
          Add Review
        </button>
        <ul className={styles.reviewList}>
          {reviews.map(r => (
            <li key={r.id} className={styles.reviewItem}>
              <span>{r.content}</span>
              <button className={styles.deleteButton} onClick={() => deleteReview(r.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
