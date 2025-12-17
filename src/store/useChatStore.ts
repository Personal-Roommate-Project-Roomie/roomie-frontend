import { create, type StateCreator } from 'zustand';

export type Emotion =
  | 'calm'
  | 'happy'
  | 'sad'
  | 'urgent'
  | 'anxious'
  | 'energetic'
  | 'neutral';
export type Sender = 'user' | 'ai';

export type Message = {
  id: string;
  text: string;
  sender: Sender;
  emotion: Emotion;
  timestamp: number;
};

type ChatState = {
  messages: Message[];
  append: (message: Message) => void;
  addMessage: (message: Message) => void;
  sendUserMessage: (text: string) => void;
  receiveBotMessage: (text: string, emotion?: Emotion) => void;
};

let counter = 0;

function buildMessage(text: string, sender: Sender, emotion: Emotion): Message {
  counter += 1;
  return {
    id: `${counter}`,
    text,
    sender,
    emotion,
    timestamp: Date.now(),
  };
}

const createChatStore: StateCreator<ChatState, [], [], ChatState> = (set) => ({
  messages: [
    buildMessage('Welcome back! How are you feeling today?', 'ai', 'calm'),
    buildMessage('A bit overwhelmed, can we do a light check-in?', 'user', 'urgent'),
    buildMessage('Of course. Want a short breathing exercise or just to vent?', 'ai', 'happy'),
  ],
  append: (message: Message) => set((state: ChatState) => ({ messages: [...state.messages, message] })),
  addMessage: (message: Message) => set((state: ChatState) => ({ messages: [...state.messages, message] })),
  sendUserMessage: (text: string) => {
    const message = buildMessage(text, 'user', 'calm');
    set((state: ChatState) => ({ messages: [...state.messages, message] }));
  },
  receiveBotMessage: (text: string, emotion: Emotion = 'happy') => {
    const message = buildMessage(text, 'ai', emotion);
    set((state: ChatState) => ({ messages: [...state.messages, message] }));
  },
});

export const useChatStore = create<ChatState>(createChatStore);
