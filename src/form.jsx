import { useState } from 'react';
import './form.css';

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignIn = (e) => {
        e.preventDefault();
        console.log('Email:', email);
        console.log('Password:', password);
        setEmail("");
        setPassword("");
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1 className="login-title">facebook</h1>
                <form onSubmit={handleSignIn}>
                    <div className="form-group">
                        <input
                            type="email"
                            placeholder="Email or Phone Number"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="login-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="login-input"
                            required
                        />
                    </div>

                    <button type="submit" className="sign-in-btn">
                        Sign In
                    </button>

                    <div className="login-footer">
                        <a href="#forgot">Forgotten password?</a>
                    </div>

                    <div className="divider"></div>

                    <button type="button" className="create-account-btn" onClick={handleSignIn}>
                        Create New Account
                    </button>
                </form>
            </div>
        </div>
    );
}
