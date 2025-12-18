import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Card from 'react-bootstrap/Card';

const Register = () => {
    const { register, isAuthenticated, error } = useContext(AuthContext);
    const navigate = useNavigate();

    const [user, setUser] = useState({
        name: '',
        email: '',
        password: '',
        password2: '',
    });

    const { name, email, password, password2 } = user;

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);

    const onChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

    const onSubmit = (e) => {
        e.preventDefault();

        if (password !== password2) {
            alert('Passwords do not match');
            return;
        }

        register({
            name,
            email,
            password,
        });
    };

    return (
        <div className="row justify-content-center">
            <div className="col-md-6">
                <Card>
                    <Card.Body>
                        <h2 className="text-center mb-4">Register</h2>

                        {error && <Alert variant="danger">{error}</Alert>}

                        <Form onSubmit={onSubmit}>
                            <Form.Group className="mb-3" controlId="name">
                                <Form.Label>Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    value={name}
                                    onChange={onChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="email">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    value={email}
                                    onChange={onChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="password">
                                <Form.Label>Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    name="password"
                                    value={password}
                                    onChange={onChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="password2">
                                <Form.Label>Confirm Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    name="password2"
                                    value={password2}
                                    onChange={onChange}
                                    required
                                />
                            </Form.Group>

                            <div className="d-grid gap-2">
                                <Button variant="primary" type="submit">
                                    Register
                                </Button>
                            </div>
                        </Form>

                        <div className="text-center mt-3">
                            Already have an account? <Link to="/login">Login</Link>
                        </div>
                    </Card.Body>
                </Card>
            </div>
        </div>
    );
};

export default Register;
