import React from 'react';
import { Link } from 'react-router-dom';

const galleryImages = [
  '/assets/gallery/img1.jpg',
  '/assets/gallery/img2.jpg',
  '/assets/gallery/img3.jpg',
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-900 dark:to-blue-950">
      {/* Navbar */}
      <header className="w-full bg-white/80 dark:bg-slate-900/80 shadow-md backdrop-blur sticky top-0 z-20">
        <div className="container mx-auto flex items-center justify-between py-3 px-4">
          <div className="flex items-center space-x-3">
            <img src="/assets/kiet-logo.png" alt="KIET Logo" className="h-12 w-12 object-contain" />
            <span className="text-xl font-bold text-blue-800 dark:text-blue-200 tracking-tight">Kakinada Institute of Engineering and Technology</span>
          </div>
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="text-slate-700 dark:text-slate-200 hover:text-blue-600 font-medium">Home</Link>
            <Link to="#departments" className="text-slate-700 dark:text-slate-200 hover:text-blue-600 font-medium">Departments</Link>
            <Link to="#gallery" className="text-slate-700 dark:text-slate-200 hover:text-blue-600 font-medium">Gallery</Link>
            <Link to="#contact" className="text-slate-700 dark:text-slate-200 hover:text-blue-600 font-medium">Contact</Link>
            <Link to="#complaint" className="text-slate-700 dark:text-slate-200 hover:text-blue-600 font-medium">Complaint</Link>
          </nav>
        </div>
      </header>

      {/* Banner */}
      <section
        className="w-full relative h-64 md:h-96 flex items-center justify-center bg-slate-200"
        style={{
          backgroundImage: `url('https://files.oaiusercontent.com/file-2b1e2e2e-6e2e-4e2e-8e2e-2e2e2e2e2e2e.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 to-blue-400/30" />
        <div className="relative z-10 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow mb-2">Welcome to College</h1>
          <p className="text-lg md:text-2xl text-blue-100 font-medium">Empowering Innovation & Excellence</p>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="container mx-auto py-12 px-4">
        <h2 className="text-2xl font-bold text-blue-800 dark:text-blue-200 mb-6 text-center">Campus Gallery</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryImages.map((src, i) => (
            <img key={i} src={src} alt={`Gallery ${i+1}`} className="rounded-xl shadow-lg object-cover w-full h-56 md:h-64" />
          ))}
        </div>
      </section>

      {/* Complaint Section */}
      <section id="complaint" className="container mx-auto py-12 px-4 flex flex-col items-center">
        <h2 className="text-2xl font-bold text-blue-800 dark:text-blue-200 mb-4">Anonymous Complaint Portal</h2>
        <p className="mb-6 text-slate-600 dark:text-slate-300 text-center max-w-xl">Have an issue? Submit your complaint anonymously and securely. Your identity is protected and your voice matters.</p>
        <Link to="/complaint" className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg hover:from-blue-700 hover:to-cyan-600 transition-all">Go to Complaint Form</Link>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-blue-100 py-8 mt-auto">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div>
            <div className="font-bold text-lg">Kakinada Institute of Engineering and Technology</div>
            <div>NH-16, Korangi, Yanam Road, Kakinada, Andhra Pradesh 533461</div>
            <div>Email: <a href="mailto:info@kiet.edu.in" className="underline">info@kiet.edu.in</a></div>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-300" aria-label="Facebook"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.408 24 22.674V1.326C24 .592 23.406 0 22.675 0"/></svg></a>
            <a href="#" className="hover:text-blue-300" aria-label="Twitter"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557a9.83 9.83 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724c-.951.564-2.005.974-3.127 1.195a4.916 4.916 0 0 0-8.38 4.482C7.691 8.095 4.066 6.13 1.64 3.161c-.542.929-.856 2.01-.857 3.17 0 2.188 1.115 4.117 2.823 5.254a4.904 4.904 0 0 1-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.936 4.936 0 0 1-2.224.084c.627 1.956 2.444 3.377 4.6 3.417A9.867 9.867 0 0 1 0 21.543a13.94 13.94 0 0 0 7.548 2.209c9.057 0 14.009-7.496 14.009-13.986 0-.213-.005-.425-.014-.636A9.936 9.936 0 0 0 24 4.557z"/></svg></a>
            <a href="#" className="hover:text-blue-300" aria-label="Instagram"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.241 1.308 3.608.058 1.266.069 1.646.069 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.241 1.246-3.608 1.308-1.266.058-1.646.069-4.85.069s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.241-1.308-3.608C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.974-.974 2.241-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.775.13 4.602.402 3.635 1.37 2.668 2.337 2.396 3.51 2.338 4.788 2.279 6.068 2.267 6.477 2.267 12c0 5.523.012 5.932.071 7.212.058 1.278.33 2.451 1.297 3.418.967.967 2.14 1.239 3.418 1.297 1.28.059 1.689.071 7.212.071s5.932-.012 7.212-.071c1.278-.058 2.451-.33 3.418-1.297.967-.967 1.239-2.14 1.297-3.418.059-1.28.071-1.689.071-7.212s-.012-5.932-.071-7.212c-.058-1.278-.33-2.451-1.297-3.418C21.451.402 20.278.13 19 .072 17.721.013 17.311 0 14.052 0h-4.104zM12 5.838a6.162 6.162 0 0 0-6.162 6.162A6.162 6.162 0 0 0 12 18.162 6.162 6.162 0 0 0 18.162 12 6.162 6.162 0 0 0 12 5.838zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z"/></svg></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
