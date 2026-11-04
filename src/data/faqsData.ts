import { FaqItem } from '../types';

export const faqsData: FaqItem[] = [
  {
    category: 'Scope & Service',
    question: 'What does Kestrel do?',
    answer: 'Kestrel maps finance and operations work and designs supervised AI workflows. Approval gates, exception paths, and audit logs are required parts of the design.\n\nThe site does not publish client logos, testimonials, or savings figures.'
  },
  {
    category: 'Controls & Money Movement',
    question: 'Will a workflow move money or approve its own work?',
    answer: 'No.\n\nA model may prepare a recommendation. A person approves, or the item becomes an exception.\n\nKestrel does not design unattended payments, transfers, or book-closing.'
  },
  {
    category: 'Engagement Terms',
    question: 'Is there an unpaid audit or a fixed reply window?',
    answer: 'No.\n\nKestrel does not offer an unpaid audit, and it does not commit to answering inside a set number of hours.\n\nA first conversation is a conversation. A written plan happens only when both sides agree to that work.'
  },
  {
    category: 'Marketing & Evidence',
    question: 'Do you publish client logos or testimonials?',
    answer: 'Not on this site.\n\nNone are approved for publication here, and a workflow model on the work page is not a client result.'
  },
  {
    category: 'Legal Entity',
    question: 'Who is the legal operator?',
    answer: 'Kestrel is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States.\n\nThe company address is on this site and is not described as a visitor office.'
  },
  {
    category: 'Getting Started',
    question: 'How do I start?',
    answer: 'Use the contact page to describe the process and the decision a person must still make.\n\nThe form does not send email until an inbox is connected, and the page states so clearly.'
  }
];
