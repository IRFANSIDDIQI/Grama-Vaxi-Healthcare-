export interface Animal {
  id: string;
  name: string;
  type: 'Sheep' | 'Goat' | 'Cattle';
  breed: string;
  age: number;
  lastVaccinationDate?: string;
  nextVaccinationDate?: string;
  photo?: string;
}

export interface Alert {
  id: string;
  type: 'camp' | 'disease';
  title: string;
  location: string;
  date: string;
  description: string;
}

export const KANNADA_STRINGS = {
  appName: "Grama-Vaxi (ಗ್ರಾಮ-ವ್ಯಾಕ್ಸಿ)",
  ledger: "Animal Ledger (ಪ್ರಾಣಿಗಳ ದಾಖಲೆ)",
  calendar: "Vaccine Calendar (ಲಸಿಕೆ ಕ್ಯಾಲೆಂಡರ್)",
  alerts: "Alerts (ಎಚ್ಚರಿಕೆಗಳು)",
  addAnimal: "Register Animal (ಪ್ರಾಣಿ ನೋಂದಾಯಿಸಿ)",
  reportSick: "Disease Alert (ರೋಗದ ಬಗ್ಗೆ ತಿಳಿಸಿ)",
  nextShot: "Next Shot (ಮುಂದಿನ ಲಸಿಕೆ)",
  doctorArriving: "Doctor arriving at Temple Square tomorrow.",
  sheep: "Sheep (ಕುರಿ)",
  goat: "Goat (ಮೇಕೆ)",
  cattle: "Cattle (ದನ)",
  breed: "Breed (ತಳಿ)",
  age: "Age (ವಯಸ್ಸು)",
  years: "Years (ವರ್ಷಗಳು)",
  photo: "Photo (ಭಾವಚಿತ್ರ)",
};
