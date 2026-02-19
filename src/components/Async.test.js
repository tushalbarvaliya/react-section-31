import { render, screen } from "@testing-library/react";
import Async from "./Async";

describe("Async Test", () => {
  test("renders posts if request succeeds", async() => {
    window.fetch=jest.fn()
    window.fetch.mockResolvedValueOnce({json:()=>[{id:'p1',title:'first post'}]})
    render(<Async />);

    const listitemElements =  await screen.findAllByRole("listitem");
    expect(listitemElements).not.toHaveLength(0);
  });
});
