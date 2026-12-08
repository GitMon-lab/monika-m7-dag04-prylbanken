import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.tsx";
import { prylar } from "./data/prylar.ts";

describe("App", () => {
  it("har header, main och footer", () => {
    render(<App />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
  it("visar alla prylar och antalet från början", () => {
    render(<App />);
    expect(screen.getAllByRole("article")).toHaveLength(prylar.length);
    expect(screen.getByText(`Visar ${prylar.length} av ${prylar.length} prylar`)).toBeInTheDocument();
  });
  it("filtrerar när man skriver i sökfältet", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText("Sök"), "tält");
    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(screen.getByText(`Visar 2 av ${prylar.length} prylar`)).toBeInTheDocument();
  });
  it("filtrerar på kategori", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByLabelText("Kategori"), "Trädgård");
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });
  it("visar bara lediga prylar när man kryssar i rutan", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByLabelText("Bara lediga"));
    expect(screen.getAllByRole("article")).toHaveLength(6);
  });
  it("visar ett meddelande när inget matchar", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText("Sök"), "xyz");
    expect(screen.getByText("Inga prylar matchar dina filter.")).toBeInTheDocument();
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
  });
  it("visar alla prylar igen efter Rensa filter", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText("Sök"), "xyz");
    await user.click(screen.getByRole("button", { name: "Rensa filter" }));
    expect(screen.getAllByRole("article")).toHaveLength(prylar.length);
    expect(screen.getByLabelText("Sök")).toHaveValue("");
  });
  it("behåller favoriter när man filtrerar", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Favorit: Stege" }));
    await user.type(screen.getByLabelText("Sök"), "stege");
    expect(screen.getByRole("button", { name: "Favorit: Stege" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Favoriter: 1")).toBeInTheDocument();
  });
});
