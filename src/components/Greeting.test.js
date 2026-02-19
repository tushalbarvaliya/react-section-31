import { render, screen } from "@testing-library/react";
import Greeting from "./Greeting";
import userEvent from "@testing-library/user-event";

describe("greeting Component", () => {
  test("renders hello world as a test", () => {
    //arrange
    render(<Greeting />);

    //Act nothing.
    //assert
    const helloWorldElement = screen.getByText("Hello World", { exact: false });
    expect(helloWorldElement).toBeInTheDocument();
  });

  test("renders good to See you IF button was not Clicked", () => {
    //arrange
    render(<Greeting />);

    //Act

    //assert
    const outputElement = screen.getByText("good to See you", {
      exact: false,
    });
    expect(outputElement).toBeInTheDocument();
  });

  test("renders changed IF button was not Clicked", () => {
    //arrange
    render(<Greeting />);

    //Act nothing.
    const buttonElement = screen.getByRole("button");
    userEvent.click(buttonElement);
    //assert
    const outputElement = screen.getByText("changed", {
      exact: false,
    });
    expect(outputElement).toBeInTheDocument();
  });

  test('dose not render "good to see you" if the button was clicked', () => {
    render(<Greeting />);

    const buttonElement = screen.getByRole("button");
    userEvent.click(buttonElement);

    const outputElement = screen.queryByText("good to see you");
    expect(outputElement).not.toBeInTheDocument();
  });
});
