import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className=" mx-auto px-4 py-8 flex flex-col items-center gap-3 text-sm">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
          Trabalho Final Música · ADS - IFTM
        </p>
        <p>
          Feito com React + Tailwind · API rodando em http://localhost:3000
        </p>
      </div>
    </footer>
  );
};

export default Footer;
