import { createProviderDefinedToolFactoryWithOutputSchema } from '@ai-sdk/provider-utils';
import { z } from 'zod/v4';

/**
 * Code execution tool output schema
 */
export const codeExecution_20250522OutputSchema = z.object({
  type: z.literal("code_execution_result"),
  stdout: z.string(),
  stderr: z.string(),
  return_code: z.number(),
  content: z.unknown().array(),
});

/**
 * Code execution tool factory
 * 
 * Note: This tool has no factory arguments since all configuration
 * is handled server-side by Anthropic.
 */
const factory = createProviderDefinedToolFactoryWithOutputSchema<
  {
    /**
     * Python code to execute
     */
    code: string;
  },
  {
    type: "code_execution_result";
    stdout: string;
    stderr: string;
    return_code: number;
    content: unknown[];
  },
  {} // No factory args needed
>({
  id: 'anthropic.code_execution_20250522',
  name: 'code_execution',
  inputSchema: z.object({
    code: z.string().describe('Python code to execute'),
  }),
  outputSchema: codeExecution_20250522OutputSchema,
});

export const codeExecution_20250522 = (args: {} = {}) => {
  return factory(args);
};