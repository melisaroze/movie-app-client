import { useEffect, useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Row, Col, Container, Button, Table, Modal } from 'react-bootstrap';
import UserContext from '../UserContext';
import { Notyf } from 'notyf';
import MovieCard from '../components/MovieCard';
import AddMovie from './AddMovie';

const notyf = new Notyf();

export default function Movies() {

  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [updatedTitle, setupdatedTitle] = useState('');
  const [updatedDescription, setupdatedDescription] = useState('');
  const [Movies, setMovies] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const fetchData = () => {
    fetch('https://movieapp-api-lms1.onrender.com/movies/getMovies', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(res => res.json())
      .then(data => {
        if (typeof data.message !== 'string') {
          setMovies(data.movies);
        } else {
          setMovies([]);
        }
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  function updateMovieStatus(id) {
    fetch(`https://movieapp-api-lms1.onrender.com/movies/updateMovie/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify({
        title: updatedTitle,
        description: updatedDescription
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.error === 'Error in Saving') {
          notyf.error('Unsuccessful Movie Update');
        } else {
          notyf.success('Movie Updated');
          setTimeout(() => {
            notyf.dismissAll();
            fetchData(); 
          }, 800);
        }
      });
  }

  function deleteMovie(id) {
    fetch(`https://movieapp-api-lms1.onrender.com/movies/deleteMovie/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data.error === 'Error in Saving') {
          notyf.error('Unsuccessful Movie Deletion');
        } else {
          notyf.success('Movie Deleted');
          setTimeout(() => {
            notyf.dismissAll();
            fetchData();
          }, 800);
        }
      });
  }

  return (
    <>
      {user ? (
        <Container className="mt-5">
          <div className="d-flex justify-content-between align-items-center">
            <h1 className="text-center flex-grow-1">My Movies</h1>
          </div>

          {/* Normal user view: show MovieCards */}
          {!user.isAdmin ? (
            Movies.length > 0 ? (
              <Row className="mt-4">
                {Movies.map(movie => (
                  <Col md={3} key={movie._id}>
                    <MovieCard movie={movie} />
                  </Col>
                ))}
              </Row>
            ) : (
              <h4 className="text-center mt-5">No Movies Yet</h4>
            )
          ) : null }

          {/* Admin view: show table */}
          {user.isAdmin && (
            <>
              <h3 className="my-4">Admin Movie Management</h3>
              <Button variant="success" onClick={() => setShowModal(true)}>
                + Add Movie
              </Button>
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Director</th>
                    <th>Year</th>
                    <th>Genre</th>
                    <th>Description</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {Movies.map(movie => (
                    <tr key={movie._id}>
                      <td>{movie.title}</td>
                      <td>{movie.director}</td>
                      <td>{movie.year}</td>
                      <td>{movie.genre}</td>
                      <td>{movie.description}</td>
                      <td className="d-flex gap-2">
                        <Button
                          variant="warning"
                          size="sm"
                          onClick={() => updateMovieStatus(movie._id)}
                        >
                          Update
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => deleteMovie(movie._id)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </>
          )}

          <Modal
            show={showModal}
            onHide={() => setShowModal(false)}
            centered
            size="lg"
          >
            <Modal.Header closeButton>
              <Modal.Title>Add Movie</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <AddMovie />
            </Modal.Body>
          </Modal>
        </Container>
      ) : (
        <div className="text-center mt-5">
          <h3>You are not logged in</h3>
          <Link className="btn btn-primary mt-3" to="/login">
            Login to View
          </Link>
        </div>
      )}
    </>
  );
}
