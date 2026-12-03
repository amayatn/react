
import { Link } from 'react-router-dom'

function Register() {
    return (
        <div>
            <section className="auth-section">

                <div className="auth-container">

                    <h2>Create Account</h2>
                    <p>Register to get started</p>

                    <form className="auth-form">

                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                placeholder="Enter your phone number"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                placeholder="Create a password"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Confirm Password</label>
                            <input
                                type="password"
                                placeholder="Confirm your password"
                                required
                            />
                        </div>

                        <button type="submit">
                            Register
                        </button>

                    </form>

                    <p className="auth-link">
                        Already have an account?
                        <Link to="/login"> Login</Link>
                    </p>

                </div>

            </section>
        </div>
    )
}

export default Register
