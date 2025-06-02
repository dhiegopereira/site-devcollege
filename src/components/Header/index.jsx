"use client"

import Image from 'next/image';
import { HeaderContainer } from './styles';
import Link from 'next/link';
import React from 'react';

export default function Header() {
  const menu = React.useRef();

  function handleOpenMenuMobile() {
    console.log(`clicou`);
    menu.current.classList.toggle('nav-links-mobile');
  }

  function handleCloseMenuMobile() {
    menu.current.classList.toggle('nav-links-mobile');
  }
  return (
    <HeaderContainer>
      <div className="top-section">
        <div className="logo-container">
          <Image onClick={handleCloseMenuMobile} className="logo" src="/images/logo.png" alt="logo" width={120} height={40} />
          <Image onClick={handleCloseMenuMobile} className="menu-icon" src="/images/icons/menu-bar.png" alt="" width={32} height={32} />
          <nav ref={menu} className="nav-links">
            <Link onClick={handleCloseMenuMobile} href="#courses">Cursos</Link>
            <Link onClick={handleCloseMenuMobile} href="#advantages">Vantagens</Link>
            <Link onClick={handleCloseMenuMobile} href="#teaching-method">Métodos de Ensino</Link>
            <Link onClick={handleCloseMenuMobile} href="#how-it-works">Como Funciona</Link>
          </nav>
          <Link target='_blank' href={process.env.NEXT_PUBLIC_ALUNO_URL}>
            <button>Seja nosso aluno</button>
          </Link>
        </div>
        <div className="description-container">
          <div className="text-content">
            <h2>O que faltava no seu currículo para ingressar no mercado digital</h2>
            <p>
              Na DevCollege Academy transformamos mentes em desenvolvedores Full Stack, Guardiões da Segurança e Produtores de Conteúdo.
            </p>
            <p>
              Capacitamos alunos para o futuro repleto de oportunidades, com uma abordagem prática e focada em resultados.
            </p>
            <p>
              Ambiente ideal para adquirir habilidades essenciais e impulsionar o seu sucesso no mercado digital.
            </p>
          </div>
          <div className="image-container"></div>
        </div>
      </div>
    </HeaderContainer>
  );
}
