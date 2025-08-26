import { render, screen, waitFor } from "@testing-library/react";
import Home from "../../pages/Home";
import * as hooks from "../../hooks/useFetchApod";

// Mock de hook
const mockToday = {
  title: "Imagen del día prueba",
  url: "https://example.com/img.jpg",
  explanation: "Descripción de prueba",
};

describe("Home.js", () => {
  it("debería mostrar la imagen del día", async () => {
    jest.spyOn(hooks, "useFetchApodToday").mockReturnValue({
      data: mockToday,
      loading: false,
      error: null,
    });

    render(<Home />);

    
    expect(screen.getByText("Imagen del día")).toBeInTheDocument();
    expect(screen.getByText(mockToday.title)).toBeInTheDocument();
    expect(screen.getByText(mockToday.explanation)).toBeInTheDocument();

    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", mockToday.url);
    expect(img).toHaveAttribute("alt", mockToday.title);
  });

  it("debería mostrar Loader cuando loading es true", () => {
    jest.spyOn(hooks, "useFetchApodToday").mockReturnValue({
      data: null,
      loading: true,
      error: null,
    });

    render(<Home />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("debería mostrar error si hay problema", () => {
    jest.spyOn(hooks, "useFetchApodToday").mockReturnValue({
      data: null,
      loading: false,
      error: "Error de API",
    });

    render(<Home />);
    expect(screen.getByText("Error de API")).toBeInTheDocument();
  });
});