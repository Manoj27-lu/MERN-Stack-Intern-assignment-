import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Card from 'react-bootstrap/Card';

const Login = () => {
    const { login, isAuthenticated, error } = useContext(AuthContext);
    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: '',
        password: '',
    });

    const { email, password } = user;

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);

    const onChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

    const onSubmit = (e) => {
        e.preventDefault();
        login({
            email,
            password,
        });
    };

    return (
        <div className="row justify-content-center">
            <div className="col-md-6">
                <Card>
                    <Card.Body>
                        <h2 className="text-center mb-4">Login</h2>

                        {error && <Alert variant="danger">{error}</Alert>}

                        <Form onSubmit={onSubmit}>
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

                            <div className="d-grid gap-2">
                                <Button variant="primary" type="submit">
                                    Login
                                </Button>
                            </div>
                        </Form>

                        <div className="text-center mt-3">
                            Don't have an account? <Link to="/register">Register</Link>
                        </div>
                    </Card.Body>
                </Card>
            </div>
        </div>
    );
};

export default Login;
