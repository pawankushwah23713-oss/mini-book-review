'use client'
import axios from "axios";
export default function ReviewCard({ user, rating, comment, createdAt, email, currentUserEmail, reviewId, bookId, onDelete }: any) {
  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete your review?")) {
      await axios.delete(`http://localhost:5000/api/books/${bookId}/reviews/${reviewId}`, {
        data: { email: currentUserEmail },
      });
      onDelete();
    }
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="font-bold">{user}</h3>
      <p>{comment}</p>
      <p>⭐ {rating}</p>
      {currentUserEmail === email && (
        <button onClick={handleDelete} className="text-red-500 mt-2">
          Delete My Review
        </button>
      )}
    </div>
  );
}
