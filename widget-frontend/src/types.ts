export interface RepairData {
  device: string | null;
  brand: string | null;
  model: string | null;
  issues: string[];
}

export interface ContactDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}
