import React from 'react';
import Head from 'next/head';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen">
      <Head>
        <title>Gopi — 3D Portfolio</title>
        <meta name="description" content="3D portfolio built with Next.js and React Three Fiber" />
      </Head>

      <header className="w-full p-4 md:p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">GM</div>
          <div className="hidden md:block">
            <h1 className="text-lg font-semibold">Gopi Murthy</h1>
            <p className="text-sm text-gray-500">Frontend Engineer • 3D UI</p>
          </div>
        </div>
        <nav className="space-x-4">
          <a href="#about" className="text-sm hover:underline">About</a>
          <a href="#projects" className="text-sm hover:underline">Projects</a>
          <a href="#contact" className="text-sm hover:underline">Contact</a>
        </nav>
      </header>

      <main className="px-4 md:px-8 pb-12">{children}</main>

      <footer className="text-center text-sm text-gray-500 p-6">Made with ❤️ — 3D Portfolio Starter</footer>
    </div>
  );
}