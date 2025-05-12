const reformatted = require('./index');

describe("test", () => {
  it("should pass the condition", () => {
    const condition = [
      {
        text: "5F3Z-2e-9-w",
        k: 4,
        expected: "5F3Z-2E9W"
      },
      {
        text: "2-5g-3-J",
        k: 2,
        expected: "2-5G-3J"
      },
      {
        text: "2-5g-3-123456789-5g-3-123456789-5g-3-Ja",
        k: 5,
        expected: "2-5G312-34567-895G3-12345-67895-G3JA"
      }
    ];

    condition.forEach((check) => {
      expect(reformatted(check.text, check.k)).toBe(check.expected);
    });
  });
});