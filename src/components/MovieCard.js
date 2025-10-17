import {useState} from 'react';
import { Card, Button } from 'react-bootstrap';
import { Navigate, useNavigate } from 'react-router-dom';
import { Notyf } from 'notyf'; 
import { Link } from 'react-router-dom';

const notyf = new Notyf();

export default function MovieCard({movie}) {

const [selectedMovie, setSelectedMovie] = useState(null)


  function getMovie(id) {
    fetch(`https://movieapp-api-lms1.onrender.com/movies/getMovie/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`
      },
    })
      .then(res => res.json())
      .then(data => {
        if (data.error === 'Error in getting details') {
          notyf.error('Failed to get movie details');
        } else {
          notyf.success('Movie details loaded');
          setSelectedMovie(data);

          setTimeout(() => {
            notyf.dismissAll();
          }, 800);
        }
      });
  }


return (
<Card className="mb-3">
  <Card.Body>
    <Card.Title>{movie.title}</Card.Title>
    <Card.Subtitle className="mb-2 text-muted">{movie.director}</Card.Subtitle>
    <Card.Text>
      <strong>Year:</strong> {movie.year}<br />
      <strong>Genre:</strong> {movie.genre}<br />
    </Card.Text>
    
    {/* View Movie Button */}
    <Button 
    onClick={() => getMovie(movie._id)} 
    variant="primary">
      View Movie
    </Button>

    {selectedMovie && (
      <div className="mt-3">
        <h5>Movie Details:</h5>
          <p><strong>Title:</strong> {selectedMovie.title}</p>
          <p><strong>Director:</strong> {selectedMovie.director}</p>
          <p><strong>Year:</strong> {selectedMovie.year}</p>
          <p><strong>Description:</strong> {selectedMovie.description}</p>
          <p><strong>Genre:</strong> {selectedMovie.genre}</p>
          <p><strong>Comments:</strong> {selectedMovie.comments.comment}</p>
          </div>
        )}

  </Card.Body>
</Card>
)
};



                          