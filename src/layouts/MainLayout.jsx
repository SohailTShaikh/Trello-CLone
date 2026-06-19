
import Navbar from "../components/Navbar";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#1d2125]">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}