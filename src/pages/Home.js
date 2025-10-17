import { Button, Row, Col, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Notyf } from 'notyf'; 

export default function Home() {

    const notyf = new Notyf();
     setTimeout(() => {
             notyf.dismissAll();
                }, 800);


    return (
        <Container fluid className="vh-100 d-flex justify-content-center align-items-center text-center" >
        <Row>
            <Col>
                <h1>Welcome to Movie App</h1>
                <p>Create, Read, Update and Delete Movies</p>
                <Link className="btn btn-warning" to={"/movies"}>Check your movies</Link>
            </Col>
        </Row>
    </Container>
    )
}