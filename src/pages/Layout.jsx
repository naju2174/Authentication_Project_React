import Header from "../components/Header";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-10">
        {children}
      </main>
    </div>
  );
}