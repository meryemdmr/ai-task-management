import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Tasks from "./Tasks";

describe("Tasks sayfası", () => {
  it("Durumu Değiştir butonuna basınca görev durumu değişiyor", async () => {
    const user = userEvent.setup();
    render(<Tasks />);

    // Başlangıçta "Bekliyor" durumunda sadece 1 görev var
    expect(screen.getByText("Bekliyor")).toBeInTheDocument();

    // 3. görevin ("Dashboard grafik entegrasyonu") butonuna tıklıyoruz
    const changeButtons = screen.getAllByText("Durumu Değiştir");
    await user.click(changeButtons[2]);

    // Artık "Bekliyor" durumunda hiçbir görev kalmamalı
    expect(screen.queryByText("Bekliyor")).not.toBeInTheDocument();

    // "Devam Ediyor" durumunda artık 2 görev olmalı (2. görev zaten öyleydi, 3. görev de eklendi)
    const devamEdenler = screen.getAllByText("Devam Ediyor");
    expect(devamEdenler).toHaveLength(2);
  });
});