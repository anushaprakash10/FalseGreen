import { AgentWorkflowRunner, OmegaRuntime, ToolRegistry, defineWorkflow, inputStep, outputStep, tool, toolStep } from '@future-agi/omega-core';
import fs from 'node:fs'; import path from 'node:path';

export async function workflow(dir, jobs) {
  const tools = new ToolRegistry();
  for (const name of Object.keys(jobs)) {
    tools.register(tool({
      name,
      description: name,
      inputSchema: {},
      execute: async () => await jobs[name]()
    }));
  }

  const names = Object.keys(jobs);
  const flow = defineWorkflow({
    id: 'shift',
    name: 'Shift',
    steps: [
      inputStep(),
      ...names.map(n => toolStep(n, n, { arguments: {} })),
      outputStep('final', {
        inputFrom: `nodes.${names.at(-1)}.content`
      })
    ]
  }).workflow;

  const runtime = new OmegaRuntime({ tools });
  const runner = new AgentWorkflowRunner({
    runtime,
    agents: [],
    onEvent: (event) => {
      const checkpointPath = path.join(dir, 'checkpoint.json');
      if (event.kind === 'workflow.checkpointed') {
        fs.writeFileSync(checkpointPath+".tmp", JSON.stringify(event.checkpoint),{flush:true}); fs.renameSync(checkpointPath+".tmp",checkpointPath);
      }
    }
  });

  const checkpoint = fs.existsSync(path.join(dir, 'checkpoint.json'))
    ? JSON.parse(fs.readFileSync(path.join(dir, 'checkpoint.json'), 'utf-8'))
    : null;

  if (checkpoint) {
    return runner.resume(flow, { input: checkpoint.state.input }, { checkpoint });
  } else {
    return runner.run(flow, { input: {} });
  }

}
