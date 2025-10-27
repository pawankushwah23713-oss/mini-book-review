"use client";
import ReviewCard from "./ReviewCard";
import { useTheme } from "../context/ThemeContext";
type Review = {
  user: string; // backend sends string
  rating: number;
  comment: string;
  createdAt: string;
  email?: string;
  _id?: string;
};

type ReviewListProps = {
  reviews: Review[];
  onDelete?: (reviewId: string, email: string) => void;
};

export default function ReviewList({ reviews, onDelete }: ReviewListProps) {
  if (!reviews || reviews.length === 0) {
    return (
      <p className="text-center text-gray-500 italic">
        No reviews yet. Be the first to write one! ✍️
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-8">
      {reviews.map((review) => (
        <div key={review._id} className="bg-white shadow-md rounded-lg p-4 border">
          <div className="flex justify-between">
            <h3 className="font-bold">{review.user}</h3>
            <span className="text-yellow-500">⭐ {review.rating}/5</span>
          </div>
          <p className="text-gray-700 mt-2">{review.comment}</p>
          <small className="text-gray-400">
            {new Date(review.createdAt).toLocaleDateString()}
          </small>
          {onDelete && review._id && review.email && (
            <button
              onClick={() => onDelete(review._id!, review.email!)}
              className="text-red-500 text-sm mt-2 hover:underline"
            >
              🗑 Delete
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
