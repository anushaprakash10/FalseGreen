export function selectModel(value = 'qwen3:4b') {
  if (value === 'qwen3:4b' || value === 'qwen3:8b') {
    return value;
  }
  throw new Error(`Invalid model: ${value}`);
}

export const model = selectModel(process.env.FALSEGREEN_MODEL);

export function tirionConfig(template, port) {
  const baseModel = 'base_model = "qwen3:4b"';
  const baseUrl = 'http://127.0.0.1:11434/api';

  if (template.split(baseModel).length === 2 && template.split(baseUrl).length === 2) {
    const modelReplaced = template.replace(baseModel, `base_model = "${model}"`);
    const portReplaced = modelReplaced.replace(baseUrl, `http://127.0.0.1:${port}/api`);
    return portReplaced;
  } else {
    throw new Error(`Template does not contain base model ${baseModel} or base URL ${baseUrl}`);
  }
}

export function checkResume(saved, current) {
  if (!saved.model || !saved.modelDigest || saved.model !== current.model || saved.modelDigest !== current.modelDigest) {
    throw new Error(`Model or model digest differs between saved and current`);
  }
}

export function installedModel(tags) {
  const modelEntry = tags.models.find(entry => entry.name === model);
  if (!modelEntry) {
    throw new Error(`Model ${model} not found in tags`);
  }
  if (!modelEntry.digest || !/^[a-f0-9]{64}$/.test(modelEntry.digest)) {
    throw new Error(`Model digest must be 64 lowercase hex characters`);
  }
  return { model, modelDigest: modelEntry.digest };
}

export async function localIdentity(request=fetch) {
  const response=await request('http://127.0.0.1:11434/api/tags',{signal:AbortSignal.timeout(5000)});
  if(!response.ok) throw Error('Cannot read local Ollama tags');
  return installedModel(await response.json());
}
