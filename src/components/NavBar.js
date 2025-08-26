import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const Nav = styled.nav`
  background-color: #111827;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.h1`
  font-size: 1.2rem;
  font-weight: bold;
  color: #60a5fa;
  margin: 0;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 1.5rem;

    @media (max-width: 600px) {
    flex-direction: column;
    gap: 0.5rem;
`;

const StyledLink = styled(Link)`
  color: #fff;
  text-decoration: none;
  font-weight: 500;

  &:hover {
    color: #60a5fa;
  }
`;



function Navbar() {
  return (
    <Nav>
      <Logo>NASA Picture of the Day</Logo>
      <NavLinks>
        <StyledLink to="/">Home</StyledLink>
        <StyledLink to="/gallery">Galería</StyledLink>
        <StyledLink to="/search">Buscar</StyledLink>
      </NavLinks>
    </Nav>
  );
}

export default Navbar;