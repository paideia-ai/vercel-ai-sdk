import { anthropic } from '@ai-sdk/anthropic';
import { generateText } from 'ai';
import 'dotenv/config';

async function main() {
  const result = await generateText({
    model: anthropic('claude-sonnet-4-20250514'),
    tools: {
      code_execution: anthropic.tools.codeExecution_20250522(),
    },
    messages: [
      {
        role: 'user',
        content: `Please analyze this sales data using Python code execution:

Date,Product,Region,Sales,Units,Cost
2024-01-15,Laptop,North,2500,2,1800
2024-01-16,Phone,South,1200,3,900
2024-01-17,Tablet,East,800,2,600
2024-01-18,Laptop,West,2800,2,2000
2024-01-19,Phone,North,1500,4,1200

Tasks:
1. Load the data into a pandas DataFrame
2. Calculate total sales by product
3. Find the best performing region
4. Create a bar chart showing sales by product
5. Calculate profit margins (Sales - Cost)`,
      },
    ],
  });

  console.log('Claude\'s Analysis:\n');
  console.log(result.text);

  // Show tool usage
  if (result.toolCalls && result.toolCalls.length > 0) {
    console.log('\n📊 Code Executions:');
    result.toolCalls.forEach((call, index) => {
      console.log(`\n${index + 1}. Tool: ${call.toolName}`);
      if ('args' in call && call.args.code) {
        console.log('Python code executed:');
        console.log('```python');
        console.log(call.args.code);
        console.log('```');
      }
    });
  }

  if (result.usage) {
    console.log(`\nToken Usage: ${result.usage.totalTokens} tokens`);
  }
}

main().catch(console.error);