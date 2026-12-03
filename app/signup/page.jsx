import { AuthCard } from "@/components/pages/AuthCard";

export const metadata = {
  title: "Sign up",
  description: "Start your free 14-day Tuitx trial. No credit card required.",
  alternates: { canonical: "/signup" },
  openGraph: { title: "Start your free Tuitx trial", url: "/signup" },
};

export default function SignupPage() {
  return <AuthCard mode="signup" />;
}
