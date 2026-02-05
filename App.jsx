import { useState } from 'react';
import Header from './components/Header';
import SearchBox from './components/SearchBox';
import MovieList from './components/MovieList';
import MovieDetails from './components/MovieDetails';
import { movieList, getMovie } from './api/omdb';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleSearch = async (query) => {
    const data = await movieList(query);
    setMovies(data.Search || []);
  };

  const handleMovieClick = async (id) => {
    const movie = await getMovie(id);
    setSelectedMovie(movie);
  };

  return (
    <div className="page">
      <div className="app">
        <Header />
      </div>

      <div className="app2">
        <SearchBox onSearch={handleSearch} />
      </div>

      <div className="content">
        <MovieList
          movies={movies}
          onMovieClick={handleMovieClick}
        />

        {selectedMovie && (
          <MovieDetails
            movie={selectedMovie}
            onClose={() => setSelectedMovie(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
