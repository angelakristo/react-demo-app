import { Link } from "react-router-dom";

function UserCard({ user }) {
    return (
        <article>
            <Link to={`/users/${user.id}`}>
                <h2>{user.name}</h2>
                <p>Username: {user.username}</p>
                <p>Email: {user.email}</p>
                <p>Company: {user.company.name}</p>
            </Link>
        </article>
    );
}

export default UserCard;