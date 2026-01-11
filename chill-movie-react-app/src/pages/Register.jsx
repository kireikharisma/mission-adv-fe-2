import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AuthContainer from "../components/organisms/AuthContainer";
import Logo from "../components/atoms/Logo";
import AuthHeader from "../components/molecules/AuthHeader";
import Input from "../components/atoms/Input";
import Button from "../components/atoms/Button";
import Divider from "../components/atoms/Divider";
import AuthFormLinks from "../components/molecules/AuthFormLinks";
import BgRegister from "../assets/images/background-register.jpg";
import GoogleLogo from "../assets/images/logo-google.png";
import useAuthStore from "../stores/authStore";

export default function Register() {
  const navigate = useNavigate();
  const { register, user, loading, error } = useAuthStore();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [localError, setLocalError] = useState("");

  const passwordRegex =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d@$!%*?&_]{8,}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();

    // VALIDASI PASSWORD
    if (!passwordRegex.test(password)) {
      setLocalError(
        "Password minimal 8 karakter, mengandung huruf kapital, huruf kecil, angka, dan karakter unik"
      );
      return;
    }

    if (password !== confirm) {
      setLocalError("Kata sandi tidak sama");
      return;
    }

    setLocalError("");

    await register({
      username,
      password,
      avatar:
        "https://raw.githubusercontent.com/kireikharisma/mission-adv-fe-1/main/my-react-app/src/assets/images/account-image.png",
    });
  };

  useEffect(() => {
    if (user) navigate("/");
  }, [user, navigate]);

  return (
    <AuthContainer bgImage={BgRegister} onSubmit={handleSubmit}>
      <Logo />
      <AuthHeader title="Daftar" subtitle="Selamat datang!" />

      <Input
        label="Username"
        placeholder="Masukkan username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <Input
        label="Kata Sandi"
        type="password"
        placeholder="Masukkan kata sandi(min. 8 kaarakter, mengandung huruf kapital, huruf kecil, angka, dan karakter unik)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Input
        label="Konfirmasi Kata Sandi"
        type="password"
        placeholder="Masukkan kembali kata sandi"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />

      {localError && <p className="text-red-500 text-sm mt-2">{localError}</p>}

      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

      <AuthFormLinks type="register" />

      <Button variant="primary" type="submit" disabled={loading}>
        {loading ? "Memproses..." : "Daftar"}
      </Button>

      <Divider />

      <Button variant="google" icon={GoogleLogo}>
        Daftar dengan Google
      </Button>
    </AuthContainer>
  );
}
