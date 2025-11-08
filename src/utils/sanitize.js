const { JSDOM } = require("jsdom");
const createDOMPurify = require("dompurify");
const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

function sanitizeInput(input) {
  return DOMPurify.sanitize(input);
}

module.exports = { sanitizeInput };
