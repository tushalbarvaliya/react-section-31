import { render, screen } from "@testing-library/react";
import Greeting from "./Greeting";

describe("greeting Component", () => {
  test("renders hello world as a test", () => {
    //arrange
    render(<Greeting />);

    //Act nothing.
    //assert
    const helloWorldElement = screen.getByText("Hello World", { exact: false });
    expect(helloWorldElement).toBeInTheDocument();
  });
});
