
import { Link } from 'react-router-dom'

function Login() {
    return (
        <div>
            <section className="auth-section">

                <div className="auth-container">

                    <h2>Welcome Back</h2>
                    <p>Login to your account</p>

                    <form className="auth-form">

                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                placeholder="Enter your password"
                                required
                            />
                        </div>

                        <button type="submit">Login</button>

                    </form>

                    <p className="auth-link">
                        Don't have an account?
                        <Link to="/register"> Register</Link>
                    </p>

                </div>

            </section>
        </div>
    )
}

export default Login
