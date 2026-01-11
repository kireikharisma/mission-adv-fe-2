import { useSelector } from "react-redux";
import MovieSlide from "../molecules/MovieSlide";

export default function NewReleaseSection({ onPlay }) {
  const { data: movies, loading, error } = useSelector((state) => state.movies);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const newReleaseMovies = movies.filter((movie) => movie.isNewRelease);

  return (
    <section className="mt-10 px-4 pb-8">
      <h5 className="text-white text-[20px] font-bold mb-4">Rilis Baru</h5>

      <MovieSlide movies={newReleaseMovies} onPlay={onPlay} />
    </section>
  );
}
