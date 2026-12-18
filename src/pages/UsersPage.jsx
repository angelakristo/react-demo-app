import { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { getUsers } from "../services/userService";
import UserCard from "../components/UserCard";
import SearchBar from "../components/SearchBar";

function UsersPage() {
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        async function loadUsers() {
            try {
                const data = await getUsers();
                setUsers(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadUsers();
    }, []);

    function handleLogout() {
        logout();
        navigate("/login", { replace: true });
    }

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    return (
        <main>
            <h1>Users Page</h1>

            <button onClick={handleLogout}>
                Logout
            </button>

            <SearchBar
                search={search}
                onSearchChange={setSearch}
            />

            {loading && <p role="status">Loading users...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error && (
                <section>
                    <p>
                        Showing {filteredUsers.length} of {users.length} users
                    </p>

                    {filteredUsers.length === 0 ? (
                        <p>No users found.</p>
                    ) : (
                        filteredUsers.map((user) => (
                            <UserCard key={user.id} user={user} />
                        ))
                    )}
                </section>
            )}
        </main>
    );
}

export default UsersPage;