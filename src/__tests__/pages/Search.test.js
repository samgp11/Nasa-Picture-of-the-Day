import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Search from "../../pages/Search";
import * as hooks from "../../hooks/useFetchApod";


const mockData = {
  title: "Imagen de prueba",
  url: "https://example.com/img.jpg",
  explanation: "Descripción de prueba",
  date: "2025-08-25",
};

describe("Search.js", () => {
  it("debería mostrar la imagen buscada por fecha", async () => {

    jest.spyOn(hooks, "useFetchApodByDate").mockImplementation((date) => ({
      data: date === "2025-08-25" ? mockData : null,
      loading: false,
      error: null,
    }));

    render(<Search />);

    
    const input = screen.getByRole("textbox");
    await userEvent.type(input, "2025-08-25");


    const button = screen.getByRole("button", { name: /buscar/i });
    await userEvent.click(button);

   
    await waitFor(() => {
      expect(screen.getByText("Imagen de prueba")).toBeInTheDocument();
      expect(screen.getByText("Descripción de prueba")).toBeInTheDocument();
      expect(screen.getByText(/2025-08-25/)).toBeInTheDocument();
      const img = screen.getByRole("img");
      expect(img).toHaveAttribute("src", mockData.url);
    });
  });

  it("debería mostrar error si no hay datos", async () => {
    jest.spyOn(hooks, "useFetchApodByDate").mockImplementation(() => ({
      data: null,
      loading: false,
      error: "No se encontró la imagen",
    }));

    render(<Search />);

    const input = screen.getByRole("textbox");
    await userEvent.type(input, "2025-01-01");

    const button = screen.getByRole("button", { name: /buscar/i });
    await userEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText("No se encontró la imagen")).toBeInTheDocument();
    });
  });
});