// FakeDeafen - Vencord Plugin
// Shows deafen icon to others while you can still hear/speak normally

import { definePlugin } from "vencord/api/plugins";
import { React, findInReactTree, getModuleByDisplayName } from "vencord/api/utils";
import { SettingsPanel, SettingsStore } from "vencord/api/settings";

const SETTING_KEY = "fake-deafen-enabled";

export default definePlugin({
    name: "FakeDeafen",
    description: "Shows the deafen icon to others while you can still hear and speak normally",
    author: "Meshal",
    version: "1.0.0",

    settings: {
        enabled: {
            type: SettingsStore.BOOLEAN,
            default: false,
            label: "Enable Fake Deafen",
            description: "When enabled, others see you as deafened but you can still hear/speak",
        },
    },

    patches: [
        // Patch the voice state to fake deafen status
        {
            target: "getVoiceState",
            predicate: (m) => m?.getVoiceState,
            patches: [
                {
                    name: "fake-deafen-voice-state",
                    predicate: (_, res) => res?.selfDeaf !== undefined,
                    callback: (_, res) => {
                        if (SettingsStore.getSetting(SETTING_KEY, "enabled")) {
                            return { ...res, selfDeaf: true };
                        }
                        return res;
                    },
                },
            ],
        },
        // Patch the local user's voice state in the voice channel
        {
            target: "useVoiceState",
            predicate: (m) => m?.useVoiceState,
            patches: [
                {
                    name: "fake-deafen-use-voice-state",
                    predicate: (_, res) => res?.selfDeaf !== undefined,
                    callback: (_, res) => {
                        if (SettingsStore.getSetting(SETTING_KEY, "enabled")) {
                            return { ...res, selfDeaf: true };
                        }
                        return res;
                    },
                },
            ],
        },
        // Patch the deafen button to show correct visual state
        {
            target: "VoiceStates",
            predicate: (m) => m?.VoiceStates,
            patches: [
                {
                    name: "fake-deafen-voice-states",
                    predicate: (_, res) => typeof res === "function",
                    callback: (orig) => {
                        return function (props: any) {
                            const settings = SettingsStore.getSetting(SETTING_KEY, "enabled");
                            if (settings && props.userId === getModuleByDisplayName("useCurrentUser").default()?.id) {
                                props = { ...props, selfDeaf: true };
                            }
                            return orig(props);
                        };
                    },
                },
            ],
        },
    ],

    // Add a toolbar button for quick toggle
    toolbars: [
        {
            id: "fake-deafen-toggle",
            name: "Fake Deafen",
            icon: "headphones",
            tooltip: "Toggle Fake Deafen",
            onClick: () => {
                const current = SettingsStore.getSetting(SETTING_KEY, "enabled");
                SettingsStore.setSetting(SETTING_KEY, "enabled", !current);
            },
            getActive: () => SettingsStore.getSetting(SETTING_KEY, "enabled"),
        },
    ],
});