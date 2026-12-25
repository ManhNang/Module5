import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App, { getSum } from "./App";

describe("App Component & getSum function", () => {
  // 1. Test hàm getSum
  test("hàm getSum trả về đúng tổng của 2 số", () => {
    expect(getSum(1, 2)).toBe(3);
    expect(getSum(-1, 5)).toBe(4);
    expect(getSum(1.5, 2.5)).toBe(4);
  });

  // 2. Test các component có data-testid được render
  test("render đầy đủ các thành phần của form (input, button, result)", () => {
    render(<App />);

    expect(screen.getByTestId("value-one-input")).toBeInTheDocument();
    expect(screen.getByTestId("value-two-input")).toBeInTheDocument();
    expect(screen.getByTestId("button-add")).toBeInTheDocument();
    expect(screen.getByTestId("result")).toBeInTheDocument();
  });

  // 3. Test hiển thị kết quả tính tổng khi người dùng nhập và click Add
  test("hiển thị đúng 'Result: 3' khi nhập 1 và 2 rồi nhấn Add", () => {
    render(<App />);

    const inputOne = screen.getByTestId("value-one-input");
    const inputTwo = screen.getByTestId("value-two-input");
    const addButton = screen.getByTestId("button-add");
    const resultElement = screen.getByTestId("result");

    // Gán giá trị lần lượt là 1 và 2 cho hai input
    fireEvent.change(inputOne, { target: { value: "1" } });
    fireEvent.change(inputTwo, { target: { value: "2" } });

    // Giả lập sự kiện click vào nút Add
    fireEvent.click(addButton);

    // So sánh giá trị hiển thị với "Result: 3"
    expect(resultElement).toHaveTextContent("Result: 3");
  });
});