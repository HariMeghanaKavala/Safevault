const { expect } = require('chai');
const { sanitizeInput } = require('../src/utils/sanitize');

describe("XSS Prevention", () => {
  it("removes script tags", () => {
    const input = `<script>alert("XSS")</script>`;
    const output = sanitizeInput(input);
    expect(output).to.not.include("<script>");
  });
});
