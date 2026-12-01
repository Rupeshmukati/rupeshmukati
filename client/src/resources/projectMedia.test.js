import { getProjectImageBackground } from "./projectMedia";

test("uses a dark background for the transparent white project logos", () => {
  expect(
    getProjectImageBackground(
      "https://civom.co.in/wp-content/uploads/2021/12/logo.png",
    ),
  ).toBe("bg-[#050b16]");
  expect(
    getProjectImageBackground(
      "https://vkggroup.in/devbhumi/wp-content/uploads/2025/02/logo_3.png",
    ),
  ).toBe("bg-[#050b16]");
});

test("supports light backgrounds for dark logos and manual overrides", () => {
  expect(
    getProjectImageBackground(
      "https://example.com/black-logo.png",
    ),
  ).toBe("bg-slate-50");
  expect(
    getProjectImageBackground(
      "https://civom.co.in/wp-content/uploads/2021/12/logo.png",
      "light",
    ),
  ).toBe("bg-slate-50");
});

test("uses a contained thumbnail background for project artwork", () => {
  expect(
    getProjectImageBackground("https://example.com/living-room.png"),
  ).toBe("bg-gradient-to-br from-[#102b46] to-[#0A192F]");
});
