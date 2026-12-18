import { describe, test, expect, beforeEach } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";

import LoginPage from "../pages/LoginPage";
import AuthProvider from "../context/AuthProvider";

function renderLoginPage() {
    return render(
        <AuthProvider>
            <MemoryRouter initialEntries={["/login"]}>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route
                        path="/users"
                        element={<h1>Users Page</h1>}
                    />
                </Routes>
            </MemoryRouter>
        </AuthProvider>
    );
}

describe("Login Page", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    test("renders phone input and login button", () => {
        renderLoginPage();

        expect(
            screen.getByLabelText("Phone number")
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Login" })
        ).toBeInTheDocument();
    });

    test("shows an error for an empty phone number", async () => {
        const user = userEvent.setup();

        renderLoginPage();

        await user.click(
            screen.getByRole("button", { name: "Login" })
        );

        expect(
            screen.getByRole("alert")
        ).toHaveTextContent("Phone number is required.");
    });

    test("shows an error for an invalid phone number", async () => {
        const user = userEvent.setup();

        renderLoginPage();

        await user.type(
            screen.getByLabelText("Phone number"),
            "12345"
        );

        await user.click(
            screen.getByRole("button", { name: "Login" })
        );

        expect(
            screen.getByRole("alert")
        ).toHaveTextContent(
            "Enter a valid phone number starting with +254."
        );
    });

    test("redirects after successful login", async () => {
        const user = userEvent.setup();

        renderLoginPage();

        await user.type(
            screen.getByLabelText("Phone number"),
            "+254712345678"
        );

        await user.click(
            screen.getByRole("button", { name: "Login" })
        );

        expect(
            screen.getByRole("heading", { name: "Users Page" })
        ).toBeInTheDocument();

        expect(
            localStorage.getItem("isAuthenticated")
        ).toBe("true");
    });
});