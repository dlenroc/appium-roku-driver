import { BaseDriver, DeviceSettings } from '@appium/base-driver';
import type { ExternalDriver } from '@appium/types';
import type { Socket } from 'node:net';
import { capabilitiesConstraints } from './CapabilitiesConstraints.js';
import * as Commands from './commands.js';
import { updateSetting } from './commands/internal/updateSetting.js';
import type { SDK } from './helpers/sdk.js';

const allCommands: ReadonlySet<string> = new (class extends Set<string> {
  override has(): boolean {
    return true;
  }
})();

class RokuDriver
  extends BaseDriver<typeof capabilitiesConstraints>
  implements ExternalDriver<typeof capabilitiesConstraints>
{
  // Configurations
  public override desiredCapConstraints = capabilitiesConstraints;
  public override settings = new DeviceSettings({}, updateSetting.bind(this));
  public override supportedLogTypes = {};
  public override locatorStrategies = [
    'tag name',
    'link text',
    'partial link text',
    'css selector',
    'xpath',
  ];

  // Commands are executed concurrently. The queue itself must stay enabled,
  // otherwise Appium does not restart the new command timeout.
  public override get queueExemptCommands(): ReadonlySet<string> {
    return allCommands;
  }

  protected socket?: Socket | undefined;
  protected fields: Record<string, string[]> | undefined;
  protected hasODC = false;
  protected pressedKey?: string | undefined;
  protected sdk!: SDK;
}

type Commands = typeof Commands;
type RokuCommands = { [Command in keyof Commands]: Commands[Command] };
interface RokuDriver extends RokuCommands {}
for (const command in Commands) {
  (RokuDriver.prototype as any)[command] = (Commands as any)[command];
}

export { RokuDriver as Driver };
