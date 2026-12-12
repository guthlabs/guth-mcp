// Guth MCP public interface. Add missing argument documentation before the
// server computes the catalog digest. Never introduce fields or replace existing copy.
const descriptions = {
  "list_services": {
    "query": "Words describing the service you want to find."
  },
  "list_guides": {
    "offset": "Number of guides to skip before returning the next page. Start at zero.",
    "limit": "Maximum number of guides to return on this page."
  },
  "search_guides": {
    "query": "Question or keywords describing the task you want a field guide for.",
    "area": "Restrict results to this guide area. Omit to search across areas.",
    "limit": "Maximum number of matching guides to return."
  },
  "calculate_sha256": {
    "text": "Exact text to hash as UTF-8, including whitespace and line breaks."
  },
  "verify_checksum": {
    "text": "Exact UTF-8 text to verify, including whitespace and line breaks.",
    "expected": "Expected SHA-256 digest of the text as 64 hexadecimal characters."
  },
  "parse_url": {
    "url": "Complete HTTP or HTTPS address to split into components without fetching it."
  },
  "check_contrast": {
    "foreground": "Text or icon color in opaque sRGB hex, such as #212121.",
    "background": "Surface color behind the foreground in opaque sRGB hex, such as #FFFFFF."
  },
  "guth_search": {
    "query": "Words or a question describing what to find in the public Guth index.",
    "types": "Limit results to the selected resource types, such as news or research.",
    "topic": "Topic to narrow the public search results."
  },
  "get_instrument": {
    "id": "Exact instrument ID from the public catalog or a search result."
  },
  "run_instrument": {
    "id": "ID of the runnable instrument whose input schema matches the supplied inputs."
  },
  "batch_config_card": {
    "items": "Number of requests in the proposed batch.",
    "maxOutputTokens": "Proposed output token ceiling for each request.",
    "model": "Model label to display and validate in the batch preview.",
    "batchId": "Identifier for the batch configuration being previewed."
  },
  "already_ran_lookup": {
    "paperId": "Exact Commons paper ID whose verified execution receipt you want to retrieve."
  },
  "locked_scorer": {
    "paperId": "Exact Commons paper ID to evaluate using its published scoring recipe and record a receipt for."
  },
  "research_publish_draft": {
    "keywords": "Short search terms describing the paper, one per array entry.",
    "topic": "Main subject of the paper for cataloging.",
    "dataset": "Optional dataset to submit alongside the paper for review. Include its title, licence and the other fields required by this schema."
  }
};

export function describeTool(tool) {
  const properties = tool?.inputSchema?.properties;
  if (!properties || !Object.hasOwn(descriptions, tool.name)) return tool;
  let updated;
  for (const [name, description] of Object.entries(descriptions[tool.name])) {
    if (!Object.hasOwn(properties, name)) continue;
    const field = properties[name];
    if (!field || typeof field !== 'object' || Array.isArray(field) || field.description?.trim()) continue;
    updated ??= {...properties};
    updated[name] = {...field, description};
  }
  return updated ? {...tool, inputSchema: {...tool.inputSchema, properties: updated}} : tool;
}
