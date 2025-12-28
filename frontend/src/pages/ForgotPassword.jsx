import { useState } from "react";
import { Mail, CheckCircle } from "lucide-react";
import Input from "../components/Input";
import Button from "../components/Button";
import authService from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async () => {
    setLoading(true);
    await authService.requestPasswordReset(email);
    setLoading(false);
    setSuccess(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow">
        {success ? (
          <div className="text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">Check your email</h2>
            <Button onClick={() => navigate("/reset-password?token=demo")}>
              Continue
            </Button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold mb-4">Forgot Password</h2>
            <Input
              label="Email"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button loading={loading} onClick={submit}>
              Send Otp
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
