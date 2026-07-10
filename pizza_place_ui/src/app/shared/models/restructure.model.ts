import { signal } from "@angular/core"

export const restructureModel = signal({
  ORNo: '',
  termId: '0',
  termValue: 360,
  paymentDate: new Date()
})