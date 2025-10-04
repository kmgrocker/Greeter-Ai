export type EventType = 'birthday' | 'wedding' | 'babyShower' | 'funeral';

export interface CardDetails {
  [key: string]: string;
}

export interface FormField {
  id: string;
  label: string;
  placeholder: string;
  type: 'text' | 'date' | 'textarea';
  required: boolean;
}

export type FormConfig = {
  [key in EventType]: FormField[];
};
