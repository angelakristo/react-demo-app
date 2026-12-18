import { useState, useContext } from "react";
import { validatePhone } from "../utils/validation";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function LoginPage() {
    const [phone, setPhone] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    function handleSubmit(e) {
        e.preventDefault();

        const validationError = validatePhone(phone);

        if (validationError) {
            setError(validationError);
            return;
        }

        if (phone.trim() !== "+254712345678") {
            setError("Login failed. Phone number not recognized.");
            return;
        }

        setError("");
        login();
        navigate("/users");
    }

    return (
        <main>
            <h1>Login</h1>

            <form onSubmit={handleSubmit} noValidate>
                <label htmlFor="phone">Phone number</label>

                <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+254712345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                />

                {error && <p role="alert">{error}</p>}

                <button type="submit">Login</button>
            </form>
        </main>
    );
}

export default LoginPage;