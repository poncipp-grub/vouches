import LoginForm from "@/components/auth/LoginForm";

export default function LoginFormStoryboard() {
  return (
    <div className="bg-black min-h-screen">
      <LoginForm
        onLogin={(email, password) =>
          console.log("Login:", { email, password })
        }
        onSwitchToRegister={() => console.log("Switch to register")}
      />
    </div>
  );
}
