import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export const Signup = () => {
    const [name, setName] = useState("");
    const [lastName, setLastName] = useState("");
    const [age, setAge] = useState("");
    const [location, setLocation] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        const parsedAge = Number(age);
        if (!Number.isInteger(parsedAge) || parsedAge <= 0) {
            setError("La edad debe ser un número entero mayor a cero");
            return;
        }

        try {
            const response = await fetch(`${import.meta.env.VITE_BACKEND_URL || "http://localhost:3001"}/api/signup`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name,
                    last_name: lastName,
                    age: parsedAge,
                    location,
                    phone,
                    email,
                    password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.msg || "No se pudo crear el usuario");
            }

            setSuccess("Usuario creado correctamente. Ahora puedes iniciar sesión.");
            setTimeout(() => navigate("/login"), 1000);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "520px" }}>
            <div className="card shadow-sm p-4">
                <h2 className="mb-4">Registro</h2>
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        <div className="col-md-6">
                            <label className="form-label">Nombre</label>
                            <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Apellido</label>
                            <input className="form-control" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label">Edad</label>
                            <input type="number" className="form-control" value={age} onChange={(e) => setAge(e.target.value)} required />
                        </div>
                        <div className="col-md-8">
                            <label className="form-label">Ubicación</label>
                            <input className="form-control" value={location} onChange={(e) => setLocation(e.target.value)} required />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Teléfono</label>
                            <input className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Correo</label>
                            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        <div className="col-12">
                            <label className="form-label">Contraseña</label>
                            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
                        </div>
                    </div>
                    {error ? <div className="alert alert-danger mt-3">{error}</div> : null}
                    {success ? <div className="alert alert-success mt-3">{success}</div> : null}
                    <button className="btn btn-primary w-100 mt-3" type="submit">Crear cuenta</button>
                </form>
                <p className="mt-3 text-center">
                    ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
                </p>
            </div>
        </div>
    );
};
