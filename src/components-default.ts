import type {
  Props as UTreeSelectProps,
  Emits as UTreeSelectEmits,
  Slots as UTreeSelectSlots,
} from './UTreeSelect.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UTreeSelect?: UiloComponentDefault<UTreeSelectProps, UTreeSelectEmits, UTreeSelectSlots>;
  }
}
