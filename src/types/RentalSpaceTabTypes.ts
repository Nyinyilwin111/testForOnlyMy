import type{ RefObject } from 'react';

export interface SectionRefs {
  paymentRef: RefObject<HTMLDivElement>;
  maintenanceRef: RefObject<HTMLDivElement>;
  leaseRef: RefObject<HTMLDivElement>;
  historyRef: RefObject<HTMLDivElement>;
}
