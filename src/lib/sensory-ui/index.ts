export { SensoryUIProvider, useSensoryUI, type SensoryUIContextValue } from './config/provider';
export { usePlaySound, type UsePlaySoundOptions, type UsePlaySoundReturn } from './config/use-play-sound';
export { defaultConfig, mergeConfig, resolveRole, type SensoryUIConfig } from './config/config';
export type {
  SoundRole,
  SoundCategory,
  InteractionRole,
  OverlayRole,
  NavigationRole,
  NotificationRole,
  HeroRole,
} from './config/sound-roles';
export type { SoundPackName } from './config/registry';
