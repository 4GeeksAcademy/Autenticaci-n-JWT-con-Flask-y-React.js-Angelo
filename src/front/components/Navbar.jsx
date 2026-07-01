import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export const Navbar = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const [isAuthenticated, setIsAuthenticated] = useState(false);

	useEffect(() => {
		setIsAuthenticated(Boolean(sessionStorage.getItem("token")));
	}, [location]);

	const handleLogout = () => {
		sessionStorage.removeItem("token");
		setIsAuthenticated(false);
		navigate("/login");
	};

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">JWT Auth</span>
				</Link>
				<div className="ml-auto d-flex gap-2 align-items-center">
					<Link to="/demo" className="btn btn-outline-secondary btn-sm">Demo</Link>
					{isAuthenticated ? (
						<>
							<Link to="/private" className="btn btn-outline-primary btn-sm">Private</Link>
							<button className="btn btn-danger btn-sm" onClick={handleLogout}>Logout</button>
						</>
					) : (
						<>
							<Link to="/login" className="btn btn-primary btn-sm">Login</Link>
							<Link to="/signup" className="btn btn-outline-primary btn-sm">Signup</Link>
						</>
					)}
				</div>
			</div>
		</nav>
	);
};