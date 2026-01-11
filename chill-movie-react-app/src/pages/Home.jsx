import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovies } from "../features/movies/movieSlice";
import {
  fetchContinueWatching,
  addCW,
  deleteCW,
} from "../features/continueWatching/continueWatchingSlice";
import HeroSection from "../components/organisms/HeroSection";
import ContinueWatching from "../components/organisms/ContinueWatchingSection";
import TopToday from "../components/organisms/TopTodaySection";
import FilmTrending from "../components/organisms/TrendingSection";
import NewRelease from "../components/organisms/NewReleaseSection";

export default function Home() {
  const dispatch = useDispatch();

  const { data: continueWatching, loading } = useSelector(
    (state) => state.continueWatching
  );

  // READ
  useEffect(() => {
    dispatch(fetchMovies());
    dispatch(fetchContinueWatching());
  }, [dispatch]);

  // CREATE
  const handleAddContinueWatching = async (movie) => {
    if (continueWatching.some((item) => item.title === movie.title)) return;
    dispatch(addCW(movie));
  };

  // DELETE
  const handleRemoveContinueWatching = (id) => {
    dispatch(deleteCW(id));
  };

  return (
    <>
      <HeroSection />

      {!loading && (
        <ContinueWatching
          data={continueWatching}
          onRemove={handleRemoveContinueWatching}
        />
      )}

      <FilmTrending onPlay={handleAddContinueWatching} />
      <TopToday onPlay={handleAddContinueWatching} />
      <NewRelease onPlay={handleAddContinueWatching} />
    </>
  );
}
