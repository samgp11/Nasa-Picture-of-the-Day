import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../App";

test("App renderiza correctamente con rutas básicas", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  
  expect(screen.getByText(/home/i)).toBeInTheDocument();
  expect(screen.getByText(/gallery/i)).toBeInTheDocument();
  expect(screen.getByText(/search/i)).toBeInTheDocument();
});