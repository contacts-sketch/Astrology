export default function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "text-sm", md: "text-base", lg: "text-lg" };
  return (
    <div className={`flex items-center gap-0.5 ${sizes[size]}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= Math.floor(rating) ? "star-filled" : "star-empty"}>
          ★
        </span>
      ))}
    </div>
  );
}
