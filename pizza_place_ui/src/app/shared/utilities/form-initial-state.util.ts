export const borrowerFormInitialState = {
  lastName: '',
  firstName: '',
  middleName: '',
  birthDate: '',
  age: 0,
  sexId: '',
  civilStatusId: '',
  spouse: '',
  spouseOccupation: '',
  address: '',
  city: '',
  province: '',
  zipCode: '',
  contactNumber: '',
  occupation: '',
  tinNumber: ''
}

export const loanFormInitialState = {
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
}

export const userFormInitialState = {
  name: '',
  emailAddress: '',
  username: '',
  roleId: '',
  access: [] as any,
  status: ''
}

export const roleFormInitialState = {
  name: '',
  type: '',
}

export const collectionFormInitialState = {
  ORNo: '',
  amount: 0,
  rebate: 0,
  paymentDate: new Date()
}

export const restructureFormInitialState = {
  ORNo: '',
  termId: '0',
  termValue: 360,
  paymentDate: new Date()
}

export const renewalFormInitialState = {
  dateGranted: new Date(),
  dueDate: new Date(),
  bankId: 0,
  releaseCheckNo: '',
  loanAmount: 0
}