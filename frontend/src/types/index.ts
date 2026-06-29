export interface User {
  id: string;
  email: string;
}

export interface Profile {
  _id: string;
  user: string | User;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  age: number;
  gender: 'male' | 'female';
  religion: string;
  caste: string;
  motherTongue: string;
  heightCm: number;
  maritalStatus: 'never_married' | 'divorced' | 'widowed';
  city: string;
  state: string;
  country: string;
  education: string;
  profession: string;
  annualIncome: string;
  about: string;
  photo: string;
  preferences: {
    ageMin: number;
    ageMax: number;
    religions: string[];
  };
  createdAt: string;
}

export type ProfileFormData = Omit<Profile, '_id' | 'user' | 'age' | 'createdAt'>;

export interface Interest {
  _id: string;
  sender: string;
  receiver: string;
  status: 'pending' | 'accepted' | 'rejected';
  senderProfile?: Profile;
  receiverProfile?: Profile;
  createdAt: string;
}
