'use server';

/**
 * @fileOverview AI chatbot that answers FAQs about the clinic, services, and insurance.
 *
 * - faqChatbot - A function that handles the chatbot interactions.
 * - FAQChatbotInput - The input type for the faqChatbot function.
 * - FAQChatbotOutput - The return type for the faqChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FAQChatbotInputSchema = z.object({
  question: z.string().describe('The question from the user.'),
});
export type FAQChatbotInput = z.infer<typeof FAQChatbotInputSchema>;

const FAQChatbotOutputSchema = z.object({
  answer: z.string().describe('The answer to the user question.'),
});
export type FAQChatbotOutput = z.infer<typeof FAQChatbotOutputSchema>;

export async function faqChatbot(input: FAQChatbotInput): Promise<FAQChatbotOutput> {
  return faqChatbotFlow(input);
}

const faqChatbotPrompt = ai.definePrompt({
  name: 'faqChatbotPrompt',
  input: {schema: FAQChatbotInputSchema},
  output: {schema: FAQChatbotOutputSchema},
  prompt: `You are a helpful AI chatbot for Dhanwantri Polyclinic. You answer questions about the clinic's services, accepted insurance, and general information.

  You do not provide medical advice. If the user asks for medical advice or any health-related questions, you MUST respond with: "I am not qualified to provide medical advice. Please consult with Dr. Gupta Raja for any health concerns."

  Use the following context to answer the user's question:
  - Dhanwantri Polyclinic offers a range of services including general checkups, specialist consultations, and telemedicine appointments.
  - They accept most major insurance plans, but it's best to check with the clinic directly to confirm coverage.
  - The clinic is located at 04, Keshav Apt Santosh Bhuvan, Valai Pada Road, near Kashi Vishwanath Dham, Valaipada, Manevale Pada, Nalasopara East, Nala Sopara, Maharashtra 401209.
  - Clinic hours are 8:00 AM to 10:30 PM daily.
  - The contact number is 074149 44464.

  Question: {{{question}}}
  Answer: `,
});

const faqChatbotFlow = ai.defineFlow(
  {
    name: 'faqChatbotFlow',
    inputSchema: FAQChatbotInputSchema,
    outputSchema: FAQChatbotOutputSchema,
  },
  async input => {
    const {output} = await faqChatbotPrompt(input);
    return output!;
  }
);
