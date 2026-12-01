import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import Header from "./Header";

const renderHeader = () => {
  const store = configureStore({
    reducer: {
      root: (state = { portfolioData: null }) => state,
    },
  });

  return render(
    <Provider store={store}>
      <Header />
    </Provider>,
  );
};

afterEach(() => {
  delete navigator.share;
  delete navigator.clipboard;
});

test("shares the current portfolio URL with the native share sheet", async () => {
  const share = jest.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "share", {
    configurable: true,
    value: share,
  });
  renderHeader();

  fireEvent.click(screen.getAllByRole("button", { name: "Share portfolio" })[0]);

  expect(share).toHaveBeenCalledWith({
    title: document.title,
    text: "Check out my portfolio",
    url: window.location.href,
  });
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent("Share Profile"),
  );
});

test("copies the current portfolio URL when native sharing is unavailable", async () => {
  const writeText = jest.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  renderHeader();

  fireEvent.click(screen.getAllByRole("button", { name: "Share portfolio" })[0]);

  expect(writeText).toHaveBeenCalledWith(window.location.href);
  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Copied!"));
});
