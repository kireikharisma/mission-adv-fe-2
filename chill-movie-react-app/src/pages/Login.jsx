import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AuthContainer from "../components/organisms/AuthContainer";
import Logo from "../components/atoms/Logo";
import AuthHeader from "../components/molecules/AuthHeader";
import Input from "../components/atoms/Input";
import Button from "../components/atoms/Button";
import Divider from "../components/atoms/Divider";
import AuthFormLinks from "../components/molecules/AuthFormLinks";
import BgLogin from "../assets/images/background-login.jpg";
import GoogleLogo from "../assets/images/logo-google.png";
import useAuthStore from "../stores/authStore";

export default function Login() {
  const navigate = useNavigate();

  const { login, user, loading, error } = useAuthStore();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      return;
    }
    await login(username, password);
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  return (
    <AuthContainer bgImage={BgLogin} onSubmit={handleSubmit}>
      <Logo />
      <AuthHeader title="Masuk" subtitle="Selamat datang kembali!" />

      <Input
        label="Username"
        placeholder="Masukkan username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <Input
        label="Kata Sandi"
        type="password"
        placeholder="Masukkan kata sandi"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

      <AuthFormLinks type="login" />

      <Button variant="primary" type="submit" disabled={loading}>
        {loading ? "Memproses..." : "Masuk"}
      </Button>

      <Divider />

      <Button variant="google" icon={GoogleLogo}>
        Masuk dengan Google
      </Button>
    </AuthContainer>
  );
}
