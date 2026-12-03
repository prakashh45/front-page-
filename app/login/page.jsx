import { AuthCard } from "@/components/pages/AuthCard";

export const metadata = {
  title: "Log in",
  description: "Log in to your Tuitx account to create quizzes, run live sessions and view reports.",
  alternates: { canonical: "/login" },
  openGraph: { title: "Log in to Tuitx", url: "/login" },
};

export default function LoginPage() {
  return <AuthCard mode="login" />;
}
