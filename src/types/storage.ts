export type SavedMovie = {
  id: number;
  name: string | null;
  alternativeName: string | null;
  year: number | null;
  posterUrl: string | null;
  rating: number | null;
  genres: string[];
  movieLength: number | null;
};
