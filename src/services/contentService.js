import { mockResponse } from '../utils/mock';
import { announcements } from '../data/announcements';
import { faqItems } from '../data/faq';

// Conteúdo institucional ainda sem endpoint: servido a partir de src/data.
export const contentService = {
  getAnnouncements: () => mockResponse(announcements, 0),
  getFaq: () => mockResponse(faqItems, 200),
};
