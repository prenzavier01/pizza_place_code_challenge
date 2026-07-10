import { signal } from "@angular/core"

export const renewalModel = signal({
  dateGranted: new Date(),
  dueDate: new Date(),
  bankId: 0,
  releaseCheckNo: '',
  loanAmount: 0
})