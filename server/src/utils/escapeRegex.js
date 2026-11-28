// Search text goes into a RegExp, so characters like "(" or "*" must be taken literally.
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

module.exports = escapeRegex;
