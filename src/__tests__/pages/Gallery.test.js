import { render, screen } from "@testing-library/react";
import Gallery from "../../pages/Gallery";
import * as hooks from "../../hooks/useFetchApod";


const mockGallery = [
  { title: "Imagen 1", url: "https://example.com/1.jpg", date: "2025-08-20" },
  { title: "Imagen 2", url: "https://example.com/2.jpg", date: "2025-08-21" },
];

describe("Gallery.js", () => {
  it("debería renderizar todas las imágenes de la galería", () => {
    jest.spyOn(hooks, "useFetchApodLastWeek").mockReturnValue({
      data: mockGallery,
      loading: false,
      error: null,
    });

    render(<Gallery />);

    mockGallery.forEach((img) => {
      expect(screen.getByText(img.title)).toBeInTheDocument();
      expect(screen.getByText(img.date)).toBeInTheDocument();
      const renderedImg = screen.getByAltText(img.title);
      expect(renderedImg).toHaveAttribute("src", img.url);
    });
  });

  it("debería mostrar Loader cuando loading es true", () => {
    jest.spyOn(hooks, "useFetchApodLastWeek").mockReturnValue({
      data: [],
      loading: true,
      error: null,
    });

    render(<Gallery />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("debería mostrar error si hay problema", () => {
    jest.spyOn(hooks, "useFetchApodLastWeek").mockReturnValue({
      data: [],
      loading: false,
      error: "Error de API",
    });

    render(<Gallery />);
    expect(screen.getByText("Error de API")).toBeInTheDocument();
  });
});