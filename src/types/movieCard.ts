export type MovieCardData = {
  id: number;
  title: string;
  year: number | null;
  rating: number | null;
  posterUrl: string | null;
  genres: string[];
  movieLength: number | null;
};
