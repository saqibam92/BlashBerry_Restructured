// src/components/layout/Footer.jsx


export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-6 text-center">
        <p>
          &copy; {new Date().getFullYear()} BlashBerry. All Rights Reserved.
        </p>
        <p className="text-sm text-gray-400 mt-2">Refactored Edition</p>
      </div>
    </footer>
  );
}
