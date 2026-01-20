import { useTranslation } from "react-i18next";
import Input from "../components/input";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { t } = useTranslation(); // 
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    const fakeToken = "jwt-token";
    login(fakeToken);
    navigate("/builder");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-white">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-10 space-y-6 border border-gray-200">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          {t("login.welcome")}
        </h2>
        <p className="text-center text-gray-500 text-sm">
          {t("login.subtitle")}
        </p>

        <div className="space-y-4">
          <Input
            label={t("login.email")}
            type="email"
            name="email"
            placeholder={t("login.email")}
          />
          <Input
            label={t("login.password")}
            type="password"
            name="password"
            placeholder={t("login.password")}
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 shadow-md transition-colors duration-300 font-semibold"
        >
          {t("login.loginButton")}
        </button>

        <p className="text-center text-gray-500 text-sm">
          {t("login.signupPrompt")}{" "}
          <a href="/register" className="text-blue-500 hover:underline font-medium">
            {t("login.signupLink")}
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
