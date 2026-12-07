import Link from "next/link";
import "./registration.css";

// This layout wraps all 4 pages, so the nav bar shows on every page.
export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="reg-page">
      <nav className="navbar">
        <span className="brand">AIUB Registration</span>
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/courses/CSC-2106">Course Detail</Link>
        <Link href="/registration/register">Register</Link>
      </nav>
      <main className="container">{children}</main>
    </div>
  );
}
