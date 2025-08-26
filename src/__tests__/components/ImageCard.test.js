import { render, screen } from "@testing-library/react";
import ImageCard from "../../components/ImageCard";

describe("ImageCard", () => {
  const mockImage = {
    title: "Imagen de prueba",
    url: "https://example.com/img.jpg",
    date: "2025-08-25",
  };

  it("debe renderizar título, imagen y fecha", () => {
    render(<ImageCard image={mockImage} />);

    expect(screen.getByText("Imagen de prueba")).toBeInTheDocument();
    expect(screen.getByText("2025-08-25")).toBeInTheDocument();
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", mockImage.url);
    expect(img).toHaveAttribute("alt", mockImage.title);
  });
});