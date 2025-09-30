import React from 'react';
import './Header.css';

function Header() {
  const navOptions = [
    { href: '/', text: 'Inicio' },
    { href: '/acerca-de', text: 'Acerca de' },
    { href: '/proyectos', text: 'Proyectos' },
    { href: '/contacto', text: 'Contacto' },
  ];

  return (
    <header className="header">
      <h1>First web app in React</h1>
      <nav>
        <ul>
          {navOptions.map((option, index) => (
            <li key={index}><a href={option.href}>{option.text}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;