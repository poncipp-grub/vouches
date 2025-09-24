import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterFormStoryboard() {
  return (
    <div className="bg-black min-h-screen">
      <RegisterForm
        onRegister={(email, password, username) =>
          console.log("Register:", { email, password, username })
        }
        onSwitchToLogin={() => console.log("Switch to login")}
      />
    </div>
  );
}
