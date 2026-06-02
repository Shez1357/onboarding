export type PhoneOption = "new" | "forward";

export type GreetingStyle = "professional" | "friendly" | "concise";

export type VoiceGender = "male" | "female" | "neutral";

export interface SetupData {
  companyName: string;
  industry: string;
  phoneOption: PhoneOption;
  existingNumber: string;
  greetingStyle: GreetingStyle;
  voiceGender: VoiceGender;
  calendarConnected: boolean;
}

export const initialSetupData: SetupData = {
  companyName: "",
  industry: "",
  phoneOption: "new",
  existingNumber: "",
  greetingStyle: "professional",
  voiceGender: "female",
  calendarConnected: false,
};

export const SETUP_STEPS = 4;

export const INDUSTRIES = [
  "Healthcare & Dental",
  "Legal Services",
  "Real Estate",
  "Home Services",
  "Salon & Spa",
  "Financial Services",
  "Hospitality",
  "Education",
  "Technology",
  "Other",
];

export const GREETING_STYLES: {
  id: GreetingStyle;
  label: string;
  preview: string;
}[] = [
  {
    id: "professional",
    label: "Professional",
    preview:
      "Good afternoon, you've reached our office. I'm Lumi, your AI receptionist. How may I direct your call?",
  },
  {
    id: "friendly",
    label: "Friendly",
    preview:
      "Hi there! Thanks for calling — I'm Lumi, and I'm happy to help you today. What can I do for you?",
  },
  {
    id: "concise",
    label: "Concise",
    preview:
      "Hello, this is Lumi. How can I help?",
  },
];

export const MONTHLY_PRICE = 147;