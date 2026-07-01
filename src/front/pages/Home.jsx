import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export const Home = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const navigate = useNavigate();

	const handleSubmit = async (event) => {
		event.preventDefault();
		setError("");

		try {
			const response = await fetch(`${import.meta.env.VITE_BACKEND_URL || "http://localhost:3001"}/api/login`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, password }),
			});

			const data = await response.json();

			if (!response.ok) {
				throw new Error(data.msg || "Credenciales inválidas");
			}

			sessionStorage.setItem("token", data.token);
			navigate("/private");
		} catch (err) {
			setError(err.message);
		}
	};

	return (
		<div className="container mt-5" style={{ maxWidth: "460px" }}>
			<div className="card shadow-sm p-4">
				<h2 className="mb-3">Bienvenido</h2>
				<p className="text-muted">Inicia sesión aquí para entrar a tu área privada.</p>
				<form onSubmit={handleSubmit}>
					<div className="mb-3">
						<label className="form-label">Correo</label>
						<input
							type="email"
							className="form-control"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
						/>
					</div>
					<div className="mb-3">
						<label className="form-label">Contraseña</label>
						<input
							type="password"
							className="form-control"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
						/>
					</div>
					{error ? <div className="alert alert-danger">{error}</div> : null}
					<button className="btn btn-primary w-100" type="submit">Entrar</button>
				</form>
				<p className="mt-3 text-center">
					¿No tienes cuenta? <Link to="/signup">Regístrate</Link>
				</p>
			</div>
		</div>
	);
};
