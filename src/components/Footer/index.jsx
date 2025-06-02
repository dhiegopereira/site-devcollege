"use client";
import React from "react";
import { FooterContent, ScrollToTopButton } from "./styles";
import Image from "next/image";

export default function Footer() {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const button = document.getElementById('scrollToTopButton');
    if (button) {
      button.style.display = window.scrollY > 100 ? 'block' : 'none';
    }
  };

  // Adicione um observador de rolagem ao componente
  React.useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  return (
    <FooterContent>
      <div className="footer-container">
        <div className="logo-section">
          <Image src="/images/logo.png" alt="logo" width={120} height={40} priority />
          <p>
            Sobral - CE LTDA <br />
            Escola de Habilidades Digitais
          </p>
        </div>
        <div className="quick-links-section">
          <div className="quick-links-content">
            <h5>Acesso rápido</h5>
            <nav>
              <a href="#">Full Stack</a>
              <a href="#">Cibersegurança</a>
              <a href="#">Marketing Digital</a>
              <a href="#">DevOps</a>
            </nav>
          </div>
          <p>&#169; 2025 Todos os direitos reservados</p>
        </div>
        <div className="contact-section">
          <h5>Central de Atendimento</h5>
          <p>
            Whatsapp: <br />
            <a href="#">(88) 99945.4520</a>
          </p>
          <p>
            Telefone: <br />
            <a href="#">(88) 3051.3411</a>
          </p>
        </div>
      </div>
      <ScrollToTopButton id="scrollToTopButton" onClick={scrollToTop}>
        &#8593;
      </ScrollToTopButton>
    </FooterContent>
  );
}
