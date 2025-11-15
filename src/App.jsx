import { useState, useEffect } from "react";
import Alert from "./components/Alert";

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [alert, setAlert] = useState(null);

  // Validaciones
  const isValidName = name.trim().length > 0;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValidEmail = emailRegex.test(email);
  const isValidMessage = message.trim().length > 0;

  const isFormValid = isValidName && isValidEmail && isValidMessage;

  // Cerrar alerta automáticamente
  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => setAlert(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [alert]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isFormValid) {
      setAlert({ type: "error", message: "Por favor completa todos los campos correctamente." });
      return;
    }

    setAlert({ type: "success", message: `¡Gracias por tu mensaje, ${name.trim()}!` });

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">Contáctame</h2>

        {alert && <Alert type={alert.type} message={alert.message} />}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="font-semibold block mb-1">Nombre</label>
            <input
              type="text"
              className="w-full border rounded-lg p-2 mt-1"
              placeholder="Ingresa tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {!isValidName && name.length > 0 && (
              <p className="text-red-500 text-sm mt-1">El nombre no puede estar vacío.</p>
            )}
          </div>

          <div>
            <label className="font-semibold block mb-1">Correo electrónico</label>
            <input
              type="email"
              className="w-full border rounded-lg p-2 mt-1"
              placeholder="ejemplo@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {!isValidEmail && email.length > 0 && (
              <p className="text-red-500 text-sm mt-1">Correo inválido.</p>
            )}
          </div>

          <div>
            <label className="font-semibold block mb-1">Mensaje</label>
            <textarea
              className="w-full border rounded-lg p-2 mt-1 h-32"
              placeholder="Escribe tu mensaje..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            {!isValidMessage && message.length > 0 && (
              <p className="text-red-500 text-sm mt-1">El mensaje no puede estar vacío.</p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            className={`w-full py-2 rounded-lg text-white font-bold ${
              isFormValid ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
}
