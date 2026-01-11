import { useSelector } from "react-redux";
import MovieSlide from "../molecules/MovieSlide";

export default function TopTodaySection({ onPlay }) {
  const { data: movies, loading, error } = useSelector((state) => state.movies);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const topTodayMovies = movies.filter((movie) => movie.isTopToday);

  return (
    <section className="mt-10 px-4">
      <h5 className="text-white text-[20px] font-bold mb-4">
        Top Rating Film dan Series Hari ini
      </h5>

      <MovieSlide movies={topTodayMovies} onPlay={onPlay} />
    </section>
  );
}
