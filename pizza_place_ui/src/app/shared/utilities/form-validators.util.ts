import { disabled, form, maxLength, pattern, required } from "@angular/forms/signals";
import { borrowerModel } from "@shared/models/borrower.model";
import { collectionModel } from "@shared/models/collection.model";
import { loanModel } from "@shared/models/loan.model";
import { renewalModel } from "@shared/models/renewal.model";
import { restructureModel } from "@shared/models/restructure.model";
import { roleModel } from "@shared/models/role.model";
import { userModel } from "@shared/models/user.model";

export const borrowerFormValidators = () => {
  return form(borrowerModel, (schemaPath) => {
    required(schemaPath.lastName, {message: 'Last Name: Required.'});
    required(schemaPath.firstName, {message: 'First Name: Required.'});
    required(schemaPath.middleName, {message: 'Middle Name: Required.'});
    required(schemaPath.birthDate, {message: 'Birth Date: Required.'});
    required(schemaPath.age, {message: 'Age: Required.'});
    required(schemaPath.sexId, {message: 'Sex: Required.'});
    required(schemaPath.civilStatusId, {message: 'Civil Status: Required.'});
    required(schemaPath.spouse, {message: 'Spouse Name: Required.'});
    required(schemaPath.spouseOccupation, {message: 'Spouse Occupation: Required.'});
    required(schemaPath.address, {message: 'Address: Required.'});
    required(schemaPath.city, {message: 'City: Required.'});
    required(schemaPath.province, {message: 'Province: Required.'});
    required(schemaPath.zipCode, {message: 'Zip code: Required.'});
    required(schemaPath.contactNumber, {message: 'Contact Number: Required.'});
    required(schemaPath.occupation, {message: 'Occupation: Required.'});
    required(schemaPath.tinNumber, {message: 'Tin Number: Required.'});

    pattern(schemaPath.lastName, /^[a-zA-Z.\s]*$/, {message: 'Last Name: Invalid Format.'})
    pattern(schemaPath.firstName, /^[a-zA-Z.\s]*$/, {message: 'First Name: Invalid Format.'})
    pattern(schemaPath.middleName, /^[a-zA-Z.\s]*$/, {message: 'Middle Name: Invalid Format.'})
    pattern(schemaPath.spouse, /^[a-zA-Z.\s]*$/, {message: 'Spouse Name: Invalid Format.'})
    pattern(schemaPath.spouseOccupation, /^[a-zA-Z.\s]*$/, {message: 'Spouse Occupation: Invalid Format.'})
    pattern(schemaPath.zipCode, /^[0-9]*$/, {message: 'Zip Code: Invalid Format.'})
    pattern(schemaPath.contactNumber, /^\+[0-9]*$/, {message: 'Contact Number: Invalid Format.'})
    pattern(schemaPath.occupation, /^[a-zA-Z\s]*$/, {message: 'Occupation: Invalid Format.'})
    pattern(schemaPath.tinNumber, /^[0-9-]*$/, {message: 'Tin Number: Invalid Format.'})
  
    maxLength(schemaPath.lastName, 100, {message: 'Last Name: Max Length(100).'});
    maxLength(schemaPath.firstName, 100, {message: 'First Name: Max Length(100).'});
    maxLength(schemaPath.middleName, 100, {message: 'Middle Name: Max Length(100).'});
    maxLength(schemaPath.spouse, 255, {message: 'Spouse Name: Max Length(255).'});
    maxLength(schemaPath.spouseOccupation, 100, {message: 'Spouse Occupation: Max Length(100).'});
    maxLength(schemaPath.address, 255, {message: 'Address: Max Length(255).'});
    maxLength(schemaPath.city, 100, {message: 'City: Max Length(100).'});
    maxLength(schemaPath.province, 100, {message: 'Province: Max Length(100).'});
    maxLength(schemaPath.zipCode, 4, {message: 'Zip Code: Max Length(4).'});
    maxLength(schemaPath.contactNumber, 13, {message: 'Contact Number: Max Length(13).'});
    maxLength(schemaPath.occupation, 255, {message: 'Occupation: Max Length(255).'});
    maxLength(schemaPath.tinNumber, 15, {message: 'Tin Number: Max Length(15).'});
    
    disabled(schemaPath.age, () => true);
  })
}

export const loanFormValidators = () => {
  return form(loanModel, (schemaPath) => {
    // required(schemaPath.borrowerId, {message: 'Borrower: Required.'});
    required(schemaPath.loanAmount, {message: 'Loan Amount: Required.'});
    required(schemaPath.collateral, {message: 'Collateral: Required.'});
    required(schemaPath.termId, {message: 'Term: Required.'});
    required(schemaPath.termValue, {message: 'Term: Required.'});
    required(schemaPath.modeOfPayment, {message: 'Mode Of Payment: Required.'});
    required(schemaPath.paymentTerms, {message: 'Payment Terms: Required.'});
    required(schemaPath.bankId, {message: 'Bank: Required.'});
    required(schemaPath.interestId, {message: 'Interest: Required.'});
    required(schemaPath.dateGranted, {message: 'Date Granted: Required.'});
    required(schemaPath.dueDate, {message: 'Due Date: Required.'});
    required(schemaPath.releaseCheckNo, {message: 'Release Check No.: Required.'});
    required(schemaPath.coMakerName, {message: 'Co-Maker Name: Required.'});
    required(schemaPath.coMakerContact, {message: 'Co-Maker Contact: Required.'});
    required(schemaPath.coMakerAddress, {message: 'Co-Maker Address: Required.'});
    // required(schemaPath.mortStatus, {message: 'Mortgage Status: Required.'});
    // required(schemaPath.notaryFeeStatus, {message: 'Notary Fee Status: Required.'});
    
    disabled(schemaPath.dueDate, () => true);
    disabled(schemaPath.modeOfPayment, () => true);
  })
}

export const userFormValidators = () => {
  return form(userModel, (schemaPath) => {
    required(schemaPath.name, {message: 'Name: Required.'});
    required(schemaPath.emailAddress, {message: 'Email Address: Required.'});
    required(schemaPath.username, {message: 'Username: Required.'});
    required(schemaPath.roleId, {message: 'Role: Required.'});
    required(schemaPath.status, {message: 'Status: Required.'});
  })
}

export const roleFormValidators = () => {
  return form(roleModel, (schemaPath) => {
    required(schemaPath.name, {message: 'Name: Required.'});
    required(schemaPath.type, {message: 'Type: Required.'});
  });
}

export const collectionFormValidators = () => {
  return form(collectionModel, (schemaPath) => {
    required(schemaPath.ORNo, {message: 'OR Number: Required.'});
    required(schemaPath.amount, {message: 'Amount: Required.'});
    required(schemaPath.paymentDate, {message: 'Payment Date: Required.'});
  });
}

export const restructureFormValidators = () => {
  return form(restructureModel, (schemaPath) => {
    required(schemaPath.ORNo, {message: 'OR Number: Required.'});
    required(schemaPath.termId, {message: 'Term: Required.'});
    required(schemaPath.termValue, {message: 'Term Value: Required.'});
    required(schemaPath.paymentDate, {message: 'Restructure Date: Required.'});
  });
}

export const renewalFormValidators = () => {
  return form(renewalModel, (schemaPath) => {
    required(schemaPath.dateGranted, {message: 'Date Granted: Required.'});
    required(schemaPath.dueDate, {message: 'Due Date: Required.'});
    required(schemaPath.bankId, {message: 'Bank: Required.'});
    required(schemaPath.releaseCheckNo, {message: 'Release Check No.: Required.'});
    required(schemaPath.loanAmount, {message: 'Loan Amount: Required.'});
  });
}