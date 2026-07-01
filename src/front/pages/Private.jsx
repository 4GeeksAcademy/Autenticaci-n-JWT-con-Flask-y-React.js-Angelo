import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Private = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = sessionStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        const fetchPrivateData = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_BACKEND_URL || "http://localhost:3001"}/api/private`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error("No autorizado");
                }

                const data = await response.json();
                setUser(data.user);
            } catch (error) {
                sessionStorage.removeItem("token");
                navigate("/login");
            }
        };

        fetchPrivateData();
    }, [navigate]);

    return (
        <div className="container mt-5" style={{ maxWidth: "560px" }}>
            <h2 className="mb-3">Área privada</h2>
            {user ? (
                <div className="card p-4 shadow-sm">
                    <h4>Bienvenido, {user.name} {user.last_name}</h4>
                    <p className="mb-2">Has iniciado sesión correctamente con el correo: {user.email}</p>
                    <ul className="mb-0">
                        <li>Edad: {user.age}</li>
                        <li>Ubicación: {user.location}</li>
                        <li>Teléfono: {user.phone}</li>
                    </ul>
                </div>
            ) : (
                <p>Validando sesión...</p>
            )}
        </div>
    );
};
