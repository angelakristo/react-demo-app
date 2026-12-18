import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getUserById } from "../services/userService";

function UserDetailsPage() {
    const { id } = useParams();

    return <UserDetails key={id} id={id} />;
}

function UserDetails({ id }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadUser() {
            try {
                const data = await getUserById(id);

                if (active) {
                    setUser(data);
                }
            } catch (error) {
                if (active) {
                    setError(error.message);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadUser();

        return () => {
            active = false;
        };
    }, [id]);

    return (
        <main>
            <Link to="/users">← Back to Users</Link>

            <h1>User Details Page</h1>

            {loading && <p role="status">Loading user details...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error && user && (
                <section>
                    <h2>{user.name}</h2>

                    <p>Username: {user.username}</p>
                    <p>Email: {user.email}</p>
                    <p>Phone: {user.phone}</p>
                    <p>Website: {user.website}</p>
                    <p>Company: {user.company.name}</p>
                    <p>City: {user.address.city}</p>
                    <p>Street: {user.address.street}</p>
                    <p>Zipcode: {user.address.zipcode}</p>
                </section>
            )}
        </main>
    );
}

export default UserDetailsPage;