export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  symptoms: string[];
  severity: 'Low' | 'Medium' | 'High';
  date: string;
  status: 'active' | 'monitoring';
}
