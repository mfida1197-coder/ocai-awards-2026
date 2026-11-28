const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;

function parsePagination({ page = DEFAULT_PAGE, limit = DEFAULT_LIMIT }) {
  return { page, limit, skip: (page - 1) * limit };
}

function buildPage(items, total, { page, limit }) {
  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

module.exports = { parsePagination, buildPage };
