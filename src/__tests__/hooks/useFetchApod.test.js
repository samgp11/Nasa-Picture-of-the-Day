import { renderHook, act } from "@testing-library/react-hooks";
import { useFetchApodToday } from "../../hooks/useFetchApod";
import nasaApi from "../../api/nasaApi";


jest.mock("../../api/nasaApi");

describe("useFetchApodToday", () => {
  it("debería traer los datos de la API correctamente", async () => {
    const mockData = { title: "Prueba", url: "https://example.com/img.jpg" };
    nasaApi.get.mockResolvedValueOnce({ data: mockData });

    const { result, waitForNextUpdate } = renderHook(() => useFetchApodToday());


    expect(result.current.loading).toBe(true);

    await waitForNextUpdate();

   
    expect(result.current.loading).toBe(false);
    expect(result.current.data).toEqual(mockData);
    expect(result.current.error).toBeNull();
  });

  it("debería manejar errores correctamente", async () => {
    nasaApi.get.mockRejectedValueOnce(new Error("Error de API"));

    const { result, waitForNextUpdate } = renderHook(() => useFetchApodToday());

    await waitForNextUpdate();

    expect(result.current.loading).toBe(false);
    expect(result.current.data).toBeNull();
    expect(result.current.error).toBe("Error de API");
  });
});