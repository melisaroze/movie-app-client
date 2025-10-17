import {useState} from 'react';
import { Card, Button } from 'react-bootstrap';
import { Navigate, useNavigate } from 'react-router-dom';
import { Notyf } from 'notyf'; 
import { Link } from 'react-router-dom';

export default function MovieCard({movie, user, updateMovie, deleteMovie}) {

	const notyf = new Notyf();

	const { _id, title, director, year, description, comments} = movie;



return (
<Card className="mb-3">
  <Card.Body>
    <Card.Title>{movie.title}</Card.Title>
    <Card.Subtitle className="mb-2 text-muted">{movie.director}</Card.Subtitle>
    <Card.Text>
      <strong>Year:</strong> {movie.year}<br />
      <strong>Genre:</strong> {movie.genre}<br />
      <strong>Description:</strong> {movie.description}<br />
      <strong>Comments:</strong> {movie.comments.comment}
    </Card.Text>
    
    {/* View Movie Button */}
    <Button as={Link} to={`/movies/${movie._id}`} variant="primary">
      View Movie
    </Button>
  </Card.Body>
</Card>
)
};

