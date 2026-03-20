export type MovieGenre = {
  name: string;
};

export type MoviePoster = {
  url: string | null;
  previewUrl: string | null;
};

export type MovieRating = {
  kp: number | null;
};

export type MoviePremiere = {
  country: string | null;
  world: string | null;
  russia: string | null;
  digital: string | null;
  cinema: string | null;
  bluray: string | null;
  dvd: string | null;
};

export type Movie = {
  id: number;
  name: string | null;
  alternativeName: string | null;
  year: number | null;
  description: string | null;
  poster: MoviePoster | null;
  rating: MovieRating | null;
  genres: MovieGenre[];
  movieLength: number | null;
  releaseYears?: Array<{
    start: number;
    end: number | null;
  }>;
  premiere: MoviePremiere | null;
};
