pp/**
 * Category schema (columns, notes, which column holds a $ amount) is fixed
 * -- it mirrors the six expense categories on the reference PDF. Each
 * sample dataset below only supplies `rows` per category key; a missing
 * key means the worker submitted nothing in that category. app.js merges
 * this schema with a dataset's rows to build the live, editable state, and
 * lets the user Add/Remove rows or reveal an empty category from there.
 */
const EXPENSE_CATEGORIES = [
  {
    key: 'prescription',
    title: 'Prescription Drugs',
    columns: [
      { label: 'Drug Name', width: 18 },
      { label: 'Prescription Date', width: 18 },
      { label: 'Date Purchased', width: 18 },
      { label: 'Healthcare Provider Name', width: 28 },
      { label: 'Paid Amount', width: 18 },
    ],
    amountIndex: 4,
  },
  {
    key: 'otc',
    title: 'Over-the-Counter Drugs',
    columns: [
      { label: 'Drug Name', width: 16 },
      { label: 'Date Purchased', width: 18 },
      { label: 'Paid Amount', width: 14 },
      { label: "Seller's Name", width: 24 },
      { label: 'Reason for Purchasing', width: 28 },
    ],
    amountIndex: 2,
  },
  {
    key: 'supplies',
    title: 'Bandages, Braces or Other Medical Supplies',
    columns: [
      { label: 'Item Purchased', width: 16 },
      { label: 'Date Purchased', width: 14 },
      { label: 'Was this Prescribed?', width: 16 },
      { label: 'Healthcare Provider Name', width: 20 },
      { label: 'Paid Amount', width: 12 },
      { label: "Seller's Name", width: 22 },
    ],
    amountIndex: 4,
  },
  {
    key: 'parking',
    title: 'Parking for Medical Appointments',
    columns: [
      { label: 'Address of Healthcare Provider/Medical Facility', width: 40 },
      { label: 'Date', width: 15 },
      { label: 'Paid Amount', width: 13 },
      { label: 'Meter Used?', width: 13 },
      { label: 'Meter Number', width: 19 },
    ],
    amountIndex: 2,
  },
  {
    key: 'mileage',
    title: 'Mileage to Medical Appointments',
    note:
      'The WCB will generally reimburse only those transportation costs which are in excess of costs that ' +
      'would be incurred by the worker while travelling to and from work.',
    columns: [
      { label: 'Appointment Date', width: 14 },
      { label: 'Address of Healthcare Provider/Medical Facility', width: 36 },
      { label: 'Address of Workplace', width: 36 },
      { label: 'Number of km (Round Trip)', width: 14 },
    ],
    amountIndex: -1,
  },
  {
    key: 'bustaxi',
    title: 'Bus or Taxi Fare for Medical Appointments',
    note: '*Note: Pre-approval is required from your WCB representative to claim taxi fare(s).',
    columns: [
      { label: 'Appointment Date', width: 14 },
      { label: 'Address of Starting Point', width: 28 },
      { label: 'Address of Healthcare Provider/Medical Facility', width: 32 },
      { label: 'Bus or Taxi (indicate one)', width: 13 },
      { label: 'Total Fare Paid', width: 13 },
    ],
    amountIndex: 4,
  },
];

const EXPENSE_DATASETS = {
  sample: {
    label: 'Sample A - matches reference PDF',
    claimNo: '20042047',
    workerName: 'Madeleine Willson',
    workerAppId: '712041',
    submittedDate: 'March 28, 2024',
    submittedTime: '20:43',
    privacyNotice: true,
    rows: {
      prescription: [['Naproxen', 'February 28, 2024', 'February 29, 2024', 'Dr. Best', '$20.00']],
      otc: [['Advil', 'March 28, 2024', '$8.00', 'Shoppers Drug Mart', 'Pain']],
      supplies: [['Tensor', 'February 28, 2024', 'Yes', 'Dr. Best', '$10.00', 'Shoppers DrugMart']],
      parking: [['333 St Mary Ave, Winnipeg MB R3C4A5, Canada', 'March 28, 2024', '$10.00', 'yes', '12245']],
      mileage: [
        [
          'March 28, 2024',
          'HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada',
          'WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada',
          '20 km',
        ],
      ],
      bustaxi: [
        ['March 28, 2024', '', "HSC Winnipeg Women's Hospital, 665 William Ave, Winnipeg MB R3E 0Z2, Canada", 'Bus', '$3.00'],
        ['March 27, 2024', '25 Furby St, Winnipeg MB R3C2A2, Canada', '440 Edmonton St, Winnipeg MB R3B 2M4, Canada', 'Taxi', '$15.00'],
      ],
    },
  },

  minimal: {
    label: 'Sample B - single expense item',
    claimNo: '20051190',
    workerName: 'Alex Chen',
    workerAppId: '803217',
    submittedDate: 'May 2, 2024',
    submittedTime: '09:12',
    privacyNotice: true,
    rows: {
      parking: [['200 Main St, Winnipeg MB, Canada', 'May 1, 2024', '$6.00', 'yes', '4410']],
    },
  },

  heavy: {
    label: 'Sample C - 12 mileage trips + multiple categories',
    claimNo: '20063325',
    workerName: 'Priya Kapoor',
    workerAppId: '918842',
    submittedDate: 'June 30, 2024',
    submittedTime: '11:26',
    privacyNotice: true,
    rows: {
      prescription: [
        ['Naproxen', 'April 2, 2024', 'April 2, 2024', 'Dr. Best', '$20.00'],
        ['Cyclobenzaprine', 'April 16, 2024', 'April 17, 2024', 'Dr. Best', '$14.50'],
        ['Naproxen', 'May 14, 2024', 'May 14, 2024', 'Dr. Best', '$20.00'],
      ],
      supplies: [
        ['Lumbar brace', 'April 3, 2024', 'Yes', 'Dr. Best', '$45.00', 'Shoppers Drug Mart'],
        ['Tensor bandage', 'April 20, 2024', 'No', '', '$9.00', 'Walmart'],
      ],
      mileage: [
        ['April 2, 2024', 'HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada', 'RBC Convention Centre, 375 York Ave, Winnipeg MB, Canada', '18 km'],
        ['April 9, 2024', 'Pan Am Clinic, 75 Poseidon Bay, Winnipeg MB R3M 3E4, Canada', 'RBC Convention Centre, 375 York Ave, Winnipeg MB, Canada', '22 km'],
        ['April 16, 2024', 'HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada', 'RBC Convention Centre, 375 York Ave, Winnipeg MB, Canada', '18 km'],
        ['April 23, 2024', 'Pan Am Clinic, 75 Poseidon Bay, Winnipeg MB R3M 3E4, Canada', 'RBC Convention Centre, 375 York Ave, Winnipeg MB, Canada', '22 km'],
        ['April 30, 2024', 'HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada', 'RBC Convention Centre, 375 York Ave, Winnipeg MB, Canada', '18 km'],
        ['May 7, 2024', 'Pan Am Clinic, 75 Poseidon Bay, Winnipeg MB R3M 3E4, Canada', 'RBC Convention Centre, 375 York Ave, Winnipeg MB, Canada', '22 km'],
        ['May 14, 2024', 'HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada', 'RBC Convention Centre, 375 York Ave, Winnipeg MB, Canada', '18 km'],
        ['May 21, 2024', 'Pan Am Clinic, 75 Poseidon Bay, Winnipeg MB R3M 3E4, Canada', 'RBC Convention Centre, 375 York Ave, Winnipeg MB, Canada', '22 km'],
        ['May 28, 2024', 'HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada', 'RBC Convention Centre, 375 York Ave, Winnipeg MB, Canada', '18 km'],
        ['June 4, 2024', 'Pan Am Clinic, 75 Poseidon Bay, Winnipeg MB R3M 3E4, Canada', 'RBC Convention Centre, 375 York Ave, Winnipeg MB, Canada', '22 km'],
        ['June 11, 2024', 'HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada', 'RBC Convention Centre, 375 York Ave, Winnipeg MB, Canada', '18 km'],
        ['June 18, 2024', 'Pan Am Clinic, 75 Poseidon Bay, Winnipeg MB R3M 3E4, Canada', 'RBC Convention Centre, 375 York Ave, Winnipeg MB, Canada', '22 km'],
      ],
      bustaxi: [
        ['April 5, 2024', '25 Furby St, Winnipeg MB R3C2A2, Canada', 'HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada', 'Bus', '$3.00'],
        ['April 19, 2024', '25 Furby St, Winnipeg MB R3C2A2, Canada', 'Pan Am Clinic, 75 Poseidon Bay, Winnipeg MB R3M 3E4, Canada', 'Taxi', '$18.00'],
        ['May 3, 2024', '25 Furby St, Winnipeg MB R3C2A2, Canada', 'HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada', 'Bus', '$3.00'],
      ],
    },
  },
};
