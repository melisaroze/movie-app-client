import {useState,useEffect, useContext} from 'react';
import {Form,Button} from 'react-bootstrap';
import { Navigate, useNavigate } from 'react-router-dom';
import { Notyf } from 'notyf'; 
import UserContext from '../UserContext';

const notyf = new Notyf();

export default function AddMovie({ onSuccess}){


	
	const navigate = useNavigate();

    const {user} = useContext(UserContext);

	const [title, setTitle] = useState("");
	const [director, setDirector] = useState("");
	const [year, setYear] = useState("");
	const [description, setDescription] = useState("");
	const [genre, setGenre] = useState("");

	function createMovie(e){

		e.preventDefault();

		let token = localStorage.getItem('token');
		console.log(token);

		fetch('https://movieapp-api-lms1.onrender.com/movies/addMovie', {

			method: 'POST',
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`
			},
			body: JSON.stringify({

				title: title,
				director: director,
				year: year,
				description: description,
				genre: genre

			})
		})
		.then(res => res.json())
		.then(data => {

            if (data.error === "Failed to save the movie") {


            notyf.error('Unsuccessful Movie Creation');

			} else {

			notyf.success('Movie Added');

			setTimeout(() => {
				
 			 notyf.dismissAll();
 			 if (onSuccess) onSuccess();
			 navigate("/movies");
				}, 800);
			}

		})

        setTitle("")
        setDirector("")
        setYear("")
        setDescription("")
	}

	return (

  
            <>
                <h1 className="my-5 text-center">Add Movie</h1>
                <Form onSubmit={e => createMovie(e)}>
                    <Form.Group>
                        <Form.Label>Title</Form.Label>
                        <Form.Control type="text" placeholder="Enter Title" required value={title} onChange={e => {setTitle(e.target.value)}}/>
                    </Form.Group>
                    <Form.Group>
                        <Form.Label>Director</Form.Label>
                        <Form.Control type="text" placeholder="Enter Director Name" required value={director} onChange={e => {setDirector(e.target.value)}}/>
                    </Form.Group>
                    <Form.Group>
                        <Form.Label>Year</Form.Label>
                        <Form.Control type="number" placeholder="Enter Year" required value={year} onChange={e => {setYear(e.target.value)}}/>
                    </Form.Group>
                    <Form.Group>
                        <Form.Label>Description</Form.Label>
                        <Form.Control type="text" placeholder="Enter Description" required value={description} onChange={e => {setDescription(e.target.value)}}/>
                    </Form.Group>
                    <Form.Group>
                        <Form.Label>Genre</Form.Label>
                        <Form.Control type="text" placeholder="Enter Genre" required value={genre} onChange={e => {setGenre(e.target.value)}}/>
                    </Form.Group>
                    <Button 
                    variant="primary" 
                    type="submit" 
                    className="my-5"
                    >Submit
                </Button>
               </Form>
		    </>
  );
}