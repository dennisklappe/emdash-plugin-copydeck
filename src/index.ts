import type { PluginDescriptor } from "emdash";
import { definePlugin } from "emdash";

const PLUGIN_ID = "blocks";
const PLUGIN_VERSION = "0.1.0";

export function createPlugin() {
  return definePlugin({
    id: PLUGIN_ID,
    version: PLUGIN_VERSION,
    admin: {
      entry: "emdash-plugin-blocks/admin",
      fieldWidgets: [
        { name: "list", label: "Copy list (labeled, key hidden)", fieldTypes: ["json"] },
      ],
    },
  });
}

export default createPlugin;

/** Descriptor for use in an emdash() config `plugins` array. */
export function blocksPlugin(): PluginDescriptor {
  return {
    id: PLUGIN_ID,
    version: PLUGIN_VERSION,
    entrypoint: "emdash-plugin-blocks",
    options: {},
    adminEntry: "emdash-plugin-blocks/admin",
  };
}
