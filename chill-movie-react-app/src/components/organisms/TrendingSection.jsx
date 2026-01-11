import { useSelector } from "react-redux";
import MovieSlide from "../molecules/MovieSlide";

export default function TrendingSection({ onPlay }) {
  const { data: movies, loading, error } = useSelector((state) => state.movies);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const trendingMovies = movies.filter((movie) => movie.isTrending);

  return (
    <section className="mt-10 px-4">
      <h5 className="text-white text-[20px] font-bold mb-4">Film Trending</h5>

      <MovieSlide movies={trendingMovies} onPlay={onPlay} />
    </section>
  );
}
