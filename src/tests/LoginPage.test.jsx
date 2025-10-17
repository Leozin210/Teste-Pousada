import React from "react";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import LoginPage from "../pages/LoginPage";

test("deve exibir alerta se usuário ou senha estiverem vazios", () => {
  window.alert = jest.fn();
  render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>
  );
  // restante do teste...
});
