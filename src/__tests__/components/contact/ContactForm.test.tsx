import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ContactForm from "@/components/contact/ContactForm";
import { dictionaries } from "@/i18n/dictionary";

vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href}>{children}</a>,
}));

function fill(t: (typeof dictionaries)["es"]["contact"]["form"]) {
  fireEvent.change(screen.getByLabelText(new RegExp(t.name)), { target: { value: "Ada Lovelace" } });
  fireEvent.change(screen.getByLabelText(new RegExp(t.email)), { target: { value: "ada@example.com" } });
  fireEvent.change(screen.getByLabelText(new RegExp(t.message)), {
    target: { value: "Necesitamos un sistema de clientes potenciales nuevos para nuestro taller." },
  });
}

afterEach(() => vi.unstubAllGlobals());

describe("ContactForm localization", () => {
  it("renders Spanish labels, intents, and the inquiry-pricing hint", () => {
    const t = dictionaries.es.contact.form;
    render(<ContactForm locale="es" t={t} />);
    expect(screen.getByText(t.intentLabel)).toBeTruthy();
    expect(screen.getByText(t.intents.platform.label)).toBeTruthy();
    expect(screen.getByText(t.pricingHint)).toBeTruthy();
    expect(screen.getByRole("button", { name: new RegExp(t.submit) })).toBeTruthy();
  });

  it("sends the site language and shows API validation errors in Spanish", async () => {
    const t = dictionaries.es.contact.form;
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ error: "Please enter a valid email address.", code: "invalid_email" }), {
        status: 400,
      }),
    );
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm locale="es" t={t} />);
    fill(t);
    fireEvent.click(screen.getByRole("button", { name: new RegExp(t.submit) }));

    await waitFor(() => expect(screen.getByRole("alert").textContent).toBe(t.errors.invalid_email));
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).locale).toBe("es");
  });

  it("falls back to a generic localized error for unknown codes and shows the confirmation in Spanish", async () => {
    const t = dictionaries.es.contact.form;
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ error: "Boom", code: "mystery" }), { status: 500 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm locale="es" t={t} />);
    fill(t);
    fireEvent.click(screen.getByRole("button", { name: new RegExp(t.submit) }));
    await waitFor(() => expect(screen.getByRole("alert").textContent).toBe(t.errors.generic));

    fireEvent.click(screen.getByRole("button", { name: new RegExp(t.submit) }));
    await waitFor(() => expect(screen.getByText(t.successTitle)).toBeTruthy());
    expect(screen.getByText(t.successBody)).toBeTruthy();
  });
});
