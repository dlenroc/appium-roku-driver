import type { Driver } from '../Driver.ts';

export async function pushFile(
  this: Driver,
  path: string,
  data: string
): Promise<void> {
  await this.sdk.odc.pushFile({
    path,
    // copy, small buffers share memory with unrelated data
    content: new Uint8Array(Buffer.from(data, 'base64')).buffer,
  });
}
