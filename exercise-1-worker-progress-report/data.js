/**
 * Sample datasets for the Worker Progress Report.
 * Each dataset represents a different worker submission. Switching between
 * them in the toolbar demonstrates that the whole document -- checkbox
 * selections, free-text answers, and the number of resulting pages -- is
 * driven entirely by data, not hardcoded markup.
 */
const WORKER_PROGRESS_DATASETS = {
  sample: {
    label: 'Sample A - matches reference PDF',
    claimNo: '20042047',
    formCode: 'WP',
    workerName: 'Madeleine Willson',
    workerAppId: '712041',
    submittedDate: 'March 19, 2024',
    submittedTime: '19:21',
    returnToWork: { option: 'returned', returnedDate: 'March 15, 2024' },
    working: { option: 'modified_reduced', otherText: '' },
    goingComment: 'Terrible. Testing Testing',
    expectedReturnDate: '',
    concerns: '',
    recentContact: { name: '', date: '' },
    recovery: { option: 'recovered', comment: '' },
    painScale: null,
    treatment: { option: null, providerType: '' },
    lastTreatment: { date: '', providerName: '' },
    nextTreatment: { date: '', providerName: '' },
    chiroFrequency: '',
    medication: { option: null, name: '' },
    homeExercises: { option: null, list: '' },
    otherInfo: 'No info Testing Testing',
    certify: true,
    privacyNotice: true,
  },

  minimal: {
    label: 'Sample B - minimal answers, still recovering',
    claimNo: '20051190',
    formCode: 'WP',
    workerName: 'Alex Chen',
    workerAppId: '803217',
    submittedDate: 'May 2, 2024',
    submittedTime: '09:05',
    returnToWork: { option: 'not_returned', returnedDate: '' },
    working: { option: null, otherText: '' },
    goingComment: '',
    expectedReturnDate: 'May 20, 2024',
    concerns: '',
    recentContact: { name: '', date: '' },
    recovery: { option: 'not_recovered', comment: '' },
    painScale: 6,
    treatment: { option: null, providerType: '' },
    lastTreatment: { date: '', providerName: '' },
    nextTreatment: { date: '', providerName: '' },
    chiroFrequency: '',
    medication: { option: null, name: '' },
    homeExercises: { option: null, list: '' },
    otherInfo: '',
    certify: true,
    privacyNotice: true,
  },

  detailed: {
    label: 'Sample C - long comments + full detail',
    claimNo: '20063325',
    formCode: 'WP',
    workerName: 'Priya Kapoor',
    workerAppId: '918842',
    submittedDate: 'June 11, 2024',
    submittedTime: '14:47',
    returnToWork: { option: 'returned', returnedDate: 'June 3, 2024' },
    working: { option: 'other', otherText: 'Working from home, mornings only, no lifting' },
    goingComment:
      'It has been a slow but steady process. The first two weeks back were very difficult because ' +
      'the modified duties still involved more sitting than my physiotherapist recommended, so we ' +
      'adjusted my desk setup and break schedule. By the third week I was able to complete a full ' +
      'shift without needing to leave early, though I still experience stiffness by the end of the day.',
    expectedReturnDate: '',
    concerns:
      'I am concerned that once I move back to full duties the increased standing time will aggravate ' +
      'the lower back injury again. I would like a gradual increase in hours rather than an immediate ' +
      'jump back to a full regular schedule, and I would like my workstation assessment to be repeated ' +
      'before that happens.',
    recentContact: { name: 'Daniel Osei', date: 'June 10, 2024' },
    recovery: { option: 'not_recovered', comment: 'Improving steadily, roughly 70% of pre-injury capacity.' },
    painScale: 4,
    treatment: { option: 'continuing', providerType: 'Physiotherapist' },
    lastTreatment: { date: 'June 6, 2024', providerName: 'Dr. Best' },
    nextTreatment: { date: 'June 20, 2024', providerName: 'Dr. Best' },
    chiroFrequency: 'Twice a week',
    medication: { option: 'taking', name: 'Naproxen 250mg, as needed' },
    homeExercises: { option: 'doing', list: 'Pelvic tilts, bird-dog, wall sits, hamstring stretches - 3 sets daily' },
    otherInfo:
      'My employer has been accommodating so far, but the modified role is only budgeted for another ' +
      'four weeks, after which I will need a formal accommodation plan in place.',
    certify: true,
    privacyNotice: true,
  },
};
