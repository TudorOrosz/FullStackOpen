import { useState } from "react";
import { useQuery } from "@apollo/client/react";
import { BOOKS_BY_GENRE } from "../queries";

const Books = (props) => {
  const [selectedGenre, setSelectedGenre] = useState(null);
  const hasSelectedGenre = selectedGenre !== null;
  const result = useQuery(BOOKS_BY_GENRE, {
    variables: { genre: selectedGenre ?? "" },
    skip: !props.show || !hasSelectedGenre,
    fetchPolicy: "network-only",
  });

  if (!props.show) {
    return null;
  }

  const genres = [...new Set(props.books.flatMap((book) => book.genres))];
  const books = hasSelectedGenre ? result.data?.allBooks ?? [] : props.books;

  return (
    <div>
      <h2>books</h2>
      {hasSelectedGenre && <p> in genre <b>{selectedGenre}</b></p>}
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {hasSelectedGenre && result.loading ? (
            <tr>
              <td>Loading books...</td>
            </tr>
          ) : hasSelectedGenre && result.error ? (
            <tr>
              <td>Could not load books.</td>
            </tr>
          ) : (
            books.map((a) => (
              <tr key={a.id}>
                <td>{a.title}</td>
                <td>{a.author.name}</td>
                <td>{a.published}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div>
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            type="button"
          >
            {genre}
          </button>
        ))}
        <button onClick={() => setSelectedGenre(null)} type="button">
          all genres
        </button>
      </div>
    </div>
  );
};

export default Books;
