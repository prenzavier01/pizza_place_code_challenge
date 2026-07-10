import { signal } from "@angular/core"

export const userModel = signal({
  name: '',
  emailAddress: '',
  username: '',
  roleId: '',
  access: [] as any,
  status: ''
})