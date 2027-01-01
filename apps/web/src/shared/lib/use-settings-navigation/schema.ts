import z from 'zod';

export const SettingsSearchSchema = z.object({
  settings: z.object({}),
});

export const SettingsHistoryStateSchema = z.object({
  settingsDepth: z.int().nonnegative().catch(0),
  settingsFromLink: z.boolean().catch(false),
});
