import { signal } from "@angular/core"

export const loanModel = signal({
  borrowerId: '',
  loanAmount: '',
  collateral: '',
  termId: '',
  termValue: '',
  modeOfPayment: 'NonCheque',
  paymentTerms: '',
  bankId: '',
  interestId: '',
  dateGranted: '',
  dueDate: '',
  releaseCheckNo: '',
  coMakerName: '',
  coMakerContact: '',
  coMakerAddress: '',
  mortStatus: false,
  notaryFeeStatus: false
})