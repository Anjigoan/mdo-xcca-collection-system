import { useState } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import './Login.css'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const { loginWithRedirect } = useAuth0()

    const handleSubmit = (e) => {
        e.preventDefault()

        console.log('Email:', email)
        console.log('Password:', password)

        alert('Login clicked')
    }

    return (
        <div className="login-page">
            <nav className="nav-container">
                <div className="logo">
                    <img src="src/assets/logo.png" />
                </div>
            </nav>

            <div className="login-container">
                <div className="login-card">
                    <img src="src/assets/logo-login.png" className="card-logo" />
                    <h1 className="login-title">Museo de Oro Inventory System</h1>
                    <form onSubmit={handleSubmit} className="login-form">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="test@my.xu"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <label htmlFor="password">Password</label>
                        <div className="password-wrapper">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="123456"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button
                                type="button"
                                className="show-password-btn"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>

                        <button type="submit" className="login-btn">
                            Login
                        </button>
                    </form>
                    <button
                        type="button"
                        className="login-btn"
                        onClick={() => loginWithRedirect()}
                    >
                        Login with Auth0
                    </button>


                    <a href="#" className="forgot-password">
                        Forgot Password
                    </a>
                </div>
            </div>
        </div >
    )
}

export default Login