import { signal } from "@angular/core"

export const borrowerModel = signal({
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
})