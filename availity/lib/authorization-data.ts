export interface Patient {
  firstName: string
  lastName: string
  dob: string
  id: string
  memberId: string
  gender: string
}

export interface AuthorizationRecord {
  id: number
  status: string
  statusColor: string
  lastUpdated: string
  certificateNumber: string
  patient: Patient
  payer: string
  payerLogo: string
  type: string
  subType: string
  submitted: string
  starred: boolean
  // Additional detail fields
  transactionId: string
  customerId: string
  transactionDate: string
  organization: string
  payerFull: string
  serviceType: string
  placeOfService: string
  diagnosisCode: string
  procedureCode: string
  quantity: string
  procedureFromTo: string
}

export const authorizationRecords: AuthorizationRecord[] = [
  {
    id: 1,
    status: "Pending Review",
    statusColor: "bg-yellow-100 text-yellow-800",
    lastUpdated: "3 days ago",
    certificateNumber: "12345",
    patient: {
      firstName: "John",
      lastName: "Smith",
      dob: "01/15/1985",
      id: "JS001",
      memberId: "AETNA123456789",
      gender: "Male",
    },
    payer: "AETNA",
    payerLogo: "aetna",
    type: "Authorization",
    subType: "Outpatient",
    submitted: "07/04/2025",
    starred: true,
    transactionId: "TXN-2025-070401-001",
    customerId: "CUST-12345",
    transactionDate: "2025-07-07",
    organization: "CloudCruise Medical Center",
    payerFull: "AETNA (COMMERCIAL & MEDICARE)",
    serviceType: "Outpatient Surgery",
    placeOfService: "11 - Office",
    diagnosisCode: "M25.511 - Pain in right shoulder",
    procedureCode: "29827 (CPT/HCPCS)",
    quantity: "1 Units",
    procedureFromTo: "2025-07-04 - 2026-07-04",
  },
  {
    id: 2,
    status: "Pending Action",
    statusColor: "bg-orange-100 text-orange-800",
    lastUpdated: "4 days ago",
    certificateNumber: "67890",
    patient: {
      firstName: "Sarah",
      lastName: "Johnson",
      dob: "03/22/1978",
      id: "SJ002",
      memberId: "AETNA987654321",
      gender: "Female",
    },
    payer: "AETNA",
    payerLogo: "aetna",
    type: "Authorization",
    subType: "Outpatient",
    submitted: "07/03/2025",
    starred: false,
    transactionId: "TXN-2025-070302-002",
    customerId: "CUST-67890",
    transactionDate: "2025-07-06",
    organization: "CloudCruise Medical Center",
    payerFull: "AETNA (COMMERCIAL & MEDICARE)",
    serviceType: "Physical Therapy",
    placeOfService: "11 - Office",
    diagnosisCode: "M54.5 - Low back pain",
    procedureCode: "97110 (CPT/HCPCS)",
    quantity: "12 Units",
    procedureFromTo: "2025-07-03 - 2025-08-03",
  },
  {
    id: 3,
    status: "Approved",
    statusColor: "bg-green-100 text-green-800",
    lastUpdated: "2 days ago",
    certificateNumber: "54321",
    patient: {
      firstName: "Michael",
      lastName: "Davis",
      dob: "07/10/1990",
      id: "MD003",
      memberId: "AETNA555666777",
      gender: "Male",
    },
    payer: "AETNA",
    payerLogo: "aetna",
    type: "Authorization",
    subType: "Outpatient",
    submitted: "07/05/2025",
    starred: false,
    transactionId: "TXN-2025-070503-003",
    customerId: "CUST-54321",
    transactionDate: "2025-07-08",
    organization: "CloudCruise Medical Center",
    payerFull: "AETNA (COMMERCIAL & MEDICARE)",
    serviceType: "Diagnostic Imaging",
    placeOfService: "22 - Outpatient Hospital",
    diagnosisCode: "R06.02 - Shortness of breath",
    procedureCode: "71020 (CPT/HCPCS)",
    quantity: "1 Units",
    procedureFromTo: "2025-07-05 - 2025-07-05",
  },
  {
    id: 4,
    status: "Pending Action",
    statusColor: "bg-orange-100 text-orange-800",
    lastUpdated: "5 days ago",
    certificateNumber: "N/A",
    patient: {
      firstName: "Emily",
      lastName: "Wilson",
      dob: "11/08/1982",
      id: "EW004",
      memberId: "AETNA111222333",
      gender: "Female",
    },
    payer: "AETNA",
    payerLogo: "aetna",
    type: "Authorization",
    subType: "Outpatient",
    submitted: "07/02/2025",
    starred: false,
    transactionId: "TXN-2025-070204-004",
    customerId: "CUST-11122",
    transactionDate: "2025-07-05",
    organization: "CloudCruise Medical Center",
    payerFull: "AETNA (COMMERCIAL & MEDICARE)",
    serviceType: "Specialist Consultation",
    placeOfService: "11 - Office",
    diagnosisCode: "E11.9 - Type 2 diabetes mellitus",
    procedureCode: "99213 (CPT/HCPCS)",
    quantity: "1 Units",
    procedureFromTo: "2025-07-02 - 2025-07-02",
  },
  {
    id: 5,
    status: "Denied",
    statusColor: "bg-red-100 text-red-800",
    lastUpdated: "6 days ago",
    certificateNumber: "N/A",
    patient: {
      firstName: "Robert",
      lastName: "Brown",
      dob: "05/14/1975",
      id: "RB005",
      memberId: "AETNA444555666",
      gender: "Male",
    },
    payer: "AETNA",
    payerLogo: "aetna",
    type: "Authorization",
    subType: "Outpatient",
    submitted: "07/01/2025",
    starred: true,
    transactionId: "TXN-2025-070105-005",
    customerId: "CUST-44455",
    transactionDate: "2025-07-04",
    organization: "CloudCruise Medical Center",
    payerFull: "AETNA (COMMERCIAL & MEDICARE)",
    serviceType: "Surgical Procedure",
    placeOfService: "24 - Ambulatory Surgical Center",
    diagnosisCode: "K80.20 - Calculus of gallbladder",
    procedureCode: "47562 (CPT/HCPCS)",
    quantity: "1 Units",
    procedureFromTo: "2025-07-01 - 2025-07-01",
  },
  {
    id: 6,
    status: "Pending Review",
    statusColor: "bg-yellow-100 text-yellow-800",
    lastUpdated: "2 weeks ago",
    certificateNumber: "N/A",
    patient: {
      firstName: "Lisa",
      lastName: "Anderson",
      dob: "09/30/1988",
      id: "LA006",
      memberId: "ANTHEM777888999",
      gender: "Female",
    },
    payer: "ANTHEM - NH",
    payerLogo: "anthem",
    type: "Authorization",
    subType: "Outpatient",
    submitted: "06/23/2025",
    starred: true,
    transactionId: "TXN-2025-062306-006",
    customerId: "CUST-77788",
    transactionDate: "2025-06-26",
    organization: "CloudCruise Medical Center",
    payerFull: "ANTHEM - NH (COMMERCIAL)",
    serviceType: "Mental Health Services",
    placeOfService: "11 - Office",
    diagnosisCode: "F32.9 - Major depressive disorder",
    procedureCode: "90834 (CPT/HCPCS)",
    quantity: "8 Units",
    procedureFromTo: "2025-06-23 - 2025-08-23",
  },
]

export function getAuthorizationById(id: string | number): AuthorizationRecord | undefined {
  const numericId = typeof id === "string" ? Number.parseInt(id, 10) : id
  return authorizationRecords.find((record) => record.id === numericId)
}
