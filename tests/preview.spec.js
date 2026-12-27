import { expect, test } from "@playwright/test";

test("the page was built from the commit under test", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("commit")).toHaveText(
    process.env.COMMIT_SHA || "local",
  );
});
