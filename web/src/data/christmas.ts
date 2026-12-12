// Festive arrangements that are published once a year, checked by hand
// against the official source. Update each December.

export const SEASON = 2026;

/** Parish of St Helier, "Christmas collections" (published Nov 2026). */
export const stHelierBins = {
  source: 'https://sthelier.je/dont-miss-bin-day-this-christmas-your-collections-calendar-is-here/',
  rows: [
    // date, refuse, recycling, glass
    ['2026-12-24', 'Normal', 'Normal', 'Paid collections only'],
    ['2026-12-25', 'None', 'None', 'None'],
    ['2026-12-26', "Friday's collections", "Friday's collections", 'Limited'],
    ['2026-12-27', 'Paid collections only', 'None', 'None'],
    ['2026-12-28', 'Normal', 'Normal', 'Normal'],
    ['2026-12-31', 'Normal', 'Normal', 'Normal'],
    ['2027-01-01', 'None', 'None', 'None'],
    ['2027-01-02', "Friday's collections", "Friday's collections", 'Limited'],
    ['2027-01-03', 'Paid collections only', 'None', 'None'],
    ['2027-01-04', 'Normal', 'Normal', 'Normal'],
  ] as [string, string, string, string][],
  note: 'Tuesday 29 and Wednesday 30 December: normal service.',
};

/** Hospital pharmacy: open public holidays (gov.je, Hospital pharmacy page). */
export const hospitalPharmacy = {
  hours: '10am to 1.30pm',
  phone: '01534 442627',
  source: 'https://www.gov.je/Health/DoctorDentist/PharmacistsChemists/Pages/HospitalPharmacy.aspx',
};

export const libertyBus = 'https://libertybus.je/';
