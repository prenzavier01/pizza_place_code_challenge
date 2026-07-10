import { signal } from "@angular/core"

export const roleModel = signal({
  name: '',
  type: '',
  access: [] as any
})