export interface Service {
  id: string;
  nameEn: string;
  nameBn: string;
  price: number;
  duration: number;
  descriptionEn: string;
  descriptionBn: string;
  sessionsEn: string;
  sessionsBn: string;
}

export interface Booking {
  id?: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  doctor: string;
  date: string;
  homeVisit: boolean;
  distanceKm: number;
  travelCost: number;
  notes: string;
  paymentMethod: string;
  trxId: string;
  couponApplied: string;
  discountAmount: number;
  finalFee: number;
  status: 'Pending' | 'Confirmed' | 'Completed';
  createdAt: string;
  token?: string;
  isFemalePreferred?: boolean;
}

export interface Therapist {
  id: string;
  nameEn: string;
  nameBn: string;
  degreeEn: string;
  degreeBn: string;
  specializationEn: string;
  specializationBn: string;
  image: string;
}

export interface Notice {
  id: string;
  textEn: string;
  textBn: string;
  isActive: boolean;
}
