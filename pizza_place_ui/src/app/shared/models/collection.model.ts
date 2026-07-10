import { signal } from "@angular/core"

export const collectionModel = signal({
  ORNo: '',
  amount: 0,
  rebate: 0,
  paymentDate: new Date()
})