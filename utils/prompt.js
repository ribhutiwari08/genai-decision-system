export const generatePrompt = (idea) => `
You are a product decision expert.

Return ONLY valid JSON. No extra text.

{
  "tradeoffs": [
    { "title": "", "description": "" }
  ],
  "priorities": {
    "must_have": [],
    "nice_to_have": []
  },
  "architecture": {
    "type": "",
    "reason": ""
  },
  "explanation": ""
}

Analyze this idea: ${idea}
`;