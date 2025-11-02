export interface Request {
  number: string;
  description: string;
  date: string;
}

export interface Status {
  label: string;
  color: string;
  requests: {
    number: string;
    description: string;
    date: string;
  }[];
}

