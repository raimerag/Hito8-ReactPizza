import { useContext, useState } from "react";
import { UserContext } from "../Context/UserContext";
const API_URL = import.meta.env.VITE_API_URL;
const LoginPage = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [formError, setFormError] = useState("");

  const { authenticateUser, serverError, isAuthenticated } =
    useContext(UserContext);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFormError("");

    if (!form.email || !form.password) {
      setFormError("Todos los campos son obligatorios");
      return;
    }
    const urlLogin = `${API_URL}/api/auth/login`;

    authenticateUser(urlLogin, form);
  };

  return (
    <>
      <form action="" onSubmit={handleSubmit}>
        <div className="hero bg-base-300 min-h-screen">
          <div className="hero-content flex-col lg:flex-row-reverse">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl font-bold">Inicia Sesión</h1>
              <p className="py-6">¡Bienvenido a Pizzeria Mamma Mia!</p>
            </div>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
              <div className="card-body">
                <fieldset className="fieldset">
                  <label className="label">Correo Electrónico</label>
                  <input
                    type="email"
                    name="email"
                    className="input"
                    onChange={handleChange}
                    placeholder="Correo electrónico"
                    value={form.email}
                  />

                  <label className="label">Contraseña</label>
                  <input
                    type="password"
                    name="password"
                    className="input"
                    placeholder="Contraseña"
                    onChange={handleChange}
                    value={form.password}
                  />

                  {isAuthenticated && (
                    <div
                      role="alert"
                      className="flex justify-center m-2 text-success"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-6 shrink-0 stroke-current"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>Inicio de Sesion Exitoso</span>
                    </div>
                  )}
                  {formError && (
                    <p className="text-red-500 text-xs">{formError}</p>
                  )}
                  {serverError && (
                    <p className="text-red-500 text-xs">{serverError}</p>
                  )}

                  <div>
                    <a className="link link-hover">
                      ¿Haz olvidado tu contraseña?
                    </a>
                  </div>
                  <button type="submit" className="btn btn-neutral mt-4">
                    Iniciar Sesión
                  </button>
                </fieldset>
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default LoginPage;
