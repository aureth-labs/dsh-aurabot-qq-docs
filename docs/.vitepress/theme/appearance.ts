import { ref } from 'vue'
import { presets } from './webui/presets'

export const accent = ref<string>(presets[0].accent)
export const mode = ref('system')
