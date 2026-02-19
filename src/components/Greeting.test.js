import { render, screen } from "@testing-library/react";
import Greeting from "./Greeting";

test("renders hello world as a test", () => {
  //arrange
  render(<Greeting />);

  //Act

  //assert
  const helloWorldElement = screen.getByText("Hello World",{exact:false});
  expect(helloWorldElement).toBeInTheDocument();
});
