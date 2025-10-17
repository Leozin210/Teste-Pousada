import React from "react";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Layout from "../components/Layout";

test("deve renderizar o Header e o conteúdo filho", () => {
  render(
    <MemoryRouter>
      <Layout>
        <p>Conteúdo interno</p>
      </Layout>
    </MemoryRouter>
  );

  // aqui faça seus expects...
});
