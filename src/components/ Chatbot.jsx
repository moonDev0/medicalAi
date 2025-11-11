// // src/components/Chatbot.js
// import React, { useState, useRef, useEffect } from 'react';
// import { getLLMResponse } from '../langchain/openrouterService';
// import { retrieveRelevantAdvice } from '../langchain/ragHelper';
// import {
//   getUserGenotype,
//   getUserVitals,
//   getUserBloodPressure,
//   getDoctorAvailability,
//   bookAppointment,
// } from '../services/emrService';
// import { FaPaperPlane, FaUserMd, FaUser, FaSpinner } from 'react-icons/fa';
// import styled, { keyframes } from 'styled-components';

// /* ===================== styles ===================== */

// const fadeIn = keyframes`
//   from { opacity: 0; transform: translateY(10px); }
//   to { opacity: 1; transform: translateY(0); }
// `;

// const pulse = keyframes`
//   0% { opacity: 0.6; }
//   50% { opacity: 1; }
//   100% { opacity: 0.6; }
// `;

// const spin = keyframes`
//   to { transform: rotate(360deg); }
// `;

// const ChatContainer = styled.div`
//   max-width: 800px;
//   margin: 0 auto;
//   border-radius: 12px;
//   overflow: hidden;
//   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
//   background: white;
//   display: flex;
//   flex-direction: column;
//   height: 80vh;
// `;

// const ChatHeader = styled.div`
//   background: linear-gradient(135deg, #4b6cb7 0%, #182848 100%);
//   color: white;
//   padding: 20px;
//   display: flex;
//   align-items: center;
//   gap: 15px;
// `;

// const ChatBody = styled.div`
//   flex: 1;
//   padding: 20px;
//   overflow-y: auto;
//   background: #f9f9f9;
//   display: flex;
//   flex-direction: column;
// `;

// const Message = styled.div`
//   max-width: 70%;
//   margin-bottom: 15px;
//   padding: 12px 16px;
//   border-radius: 18px;
//   line-height: 1.5;
//   position: relative;
//   animation: ${fadeIn} 0.3s ease-out;
//   box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);

//   ${props => props.sender === 'bot' ? `
//     align-self: flex-start;
//     background: white;
//     border-top-left-radius: 4px;
//     color: #333;
//     border: 1px solid #e1e1e1;
//   ` : `
//     align-self: flex-end;
//     background: linear-gradient(135deg, #4b6cb7 0%, #182848 100%);
//     color: white;
//     border-top-right-radius: 4px;
//   `}
// `;

// const SenderIcon = styled.div`
//   position: absolute;
//   top: -10px;
//   ${props => props.sender === 'bot' ? 'left: -10px;' : 'right: -10px;'}
//   width: 24px;
//   height: 24px;
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-size: 12px;

//   ${props => props.sender === 'bot' ? `
//     background: #4b6cb7;
//     color: white;
//   ` : `
//     background: white;
//     color: #4b6cb7;
//     border: 1px solid #4b6cb7;
//   `}
// `;

// const InputContainer = styled.div`
//   display: flex;
//   padding: 15px;
//   background: white;
//   border-top: 1px solid #e1e1e1;
// `;

// const InputField = styled.input`
//   flex: 1;
//   padding: 12px 15px;
//   border: 1px solid #e1e1e1;
//   border-radius: 24px;
//   outline: none;
//   font-size: 16px;
//   transition: all 0.3s;

//   &:focus {
//     border-color: #4b6cb7;
//     box-shadow: 0 0 0 2px rgba(75, 108, 183, 0.2);
//   }
// `;

// const SendButton = styled.button`
//   margin-left: 10px;
//   width: 50px;
//   height: 50px;
//   border-radius: 50%;
//   background: linear-gradient(135deg, #4b6cb7 0%, #182848 100%);
//   color: white;
//   border: none;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   cursor: pointer;
//   transition: all 0.3s;

//   &:hover { transform: scale(1.05); }
//   &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
// `;

// const TypingIndicator = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   color: #666;
//   font-size: 14px;
//   margin-top: 10px;
//   animation: ${pulse} 1.5s infinite;
// `;

// const SpinningIcon = styled(FaSpinner)`
//   animation: ${spin} 1s linear infinite;
// `;

// const DoctorAvatar = styled.div`
//   width: 40px;
//   height: 40px;
//   border-radius: 50%;
//   background: rgba(255, 255, 255, 0.2);
//   display: flex;
//   align-items: center;
//   justify-content: center;
// `;

// /* ===================== helpers ===================== */

// const userId = 1;

// function formatDoctorList(docs) {
//   if (!docs || docs.length === 0) return 'No doctors available.';
//   return docs.map(d => `${d.name}${d.specialty ? ` (${d.specialty})` : ''}`).join(', ');
// }

// async function handleUserQuery(input) {
//   const lower = input.toLowerCase().trim();

//   if (lower.includes('genotype')) {
//     const value = getUserGenotype(userId);
//     return { text: `Your genotype is: ${value}.`, context: `Genotype: ${value}` };
//   }

//   if (lower.includes('blood pressure') || lower.includes('bp')) {
//     const bp = getUserBloodPressure(userId);
//     return { text: `Your blood pressure is: ${bp}.`, context: `Blood pressure: ${bp}` };
//   }

//   if (lower.includes('vitals') || lower.includes('my vitals')) {
//     const v = getUserVitals(userId);
//     const text =
//       `Here are your vitals:\n` +
//       `• Heart Rate: ${v.heartRate} bpm\n` +
//       `• Temperature: ${v.temperature}\n` +
//       `• Weight: ${v.weight}`;
//     return {
//       text,
//       context: `Vitals -> Heart Rate: ${v.heartRate} bpm; Temperature: ${v.temperature}; Weight: ${v.weight}`,
//     };
//   }

//   if (lower.includes('available doctors')) {
//     const isTomorrow = lower.includes('tomorrow');
//     const target = isTomorrow ? new Date(Date.now() + 86400000) : new Date();
//     const date = target.toISOString().split('T')[0];
//     const docs = getDoctorAvailability(date);
//     return {
//       text: `${isTomorrow ? 'Doctors available tomorrow' : 'Doctors available today'}: ${formatDoctorList(docs)}`,
//       context: `Doctor availability for ${date}: ${formatDoctorList(docs)}`
//     };
//   }

//   if (lower.includes('book') && lower.includes('pregnancy test') && lower.includes('tomorrow')) {
//     const date = new Date(Date.now() + 86400000).toISOString().split('T')[0];
//     const text = bookAppointment(userId, date, 'Pregnancy Test', 'Dr. Aisha');
//     return { text, context: `Booked: Pregnancy Test on ${date} with Dr. Aisha` };
//   }

//   return null;
// }

// // typing effect helper
// function typeWriterEffect(fullText, onUpdate, onDone, speed = 30) {
//   let index = 0;
//   const interval = setInterval(() => {
//     onUpdate(fullText.slice(0, index + 1));
//     index++;
//     if (index === fullText.length) {
//       clearInterval(interval);
//       if (onDone) onDone();
//     }
//   }, speed);
// }

// /* ===================== component ===================== */

// export default function MedicalChatbot() {
//   const [messages, setMessages] = useState([
//     { sender: 'bot', text: "Hello! I'm Dr. AI. How can I assist you with your medical concerns today?" }
//   ]);
//   const [input, setInput] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [lastContext, setLastContext] = useState('');
//   const messagesEndRef = useRef(null);

//   const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   useEffect(() => { scrollToBottom(); }, [messages]);

//   const sendMessage = async () => {
//     if (!input.trim() || loading) return;

//     const userMsg = { sender: 'user', text: input };
//     setMessages(prev => [...prev, userMsg]);
//     setInput('');
//     setLoading(true);

//     try {
//       const emr = await handleUserQuery(userMsg.text);

//       if (emr) {
//         if (emr.context) setLastContext(emr.context);

//         // typing effect for EMR response
//         setMessages(prev => [...prev, { sender: 'bot', text: '' }]);
//         typeWriterEffect(emr.text, (partial) => {
//           setMessages(prev => {
//             const updated = [...prev];
//             updated[updated.length - 1] = { sender: 'bot', text: partial };
//             return updated;
//           });
//         }, () => setLoading(false));
//       } else {
//         const isFollowUpNormal = userMsg.text.toLowerCase().includes('normal');
//         const contextBlock = isFollowUpNormal && lastContext
//           ? `Patient previously received this data: ${lastContext}`
//           : '';

//         const retrievedAdvice = await retrieveRelevantAdvice(userMsg.text);

//         const prompt = `You are a medical assistant. Provide clear, concise, and non-alarming guidance.
// ${contextBlock ? contextBlock + '\n' : ''}

// Patient Input: "${userMsg.text}"
// Relevant Medical Information (from local RAG): "${retrievedAdvice}"

// Instructions:
// - If the question is "is it normal?", use the provided context if available.
// - Give practical next steps, red flags to watch for, and when to seek in-person care.
// - Keep it very short. not morthan 20 words`;

//         const botText = await getLLMResponse(prompt);

//         // typing effect for LLM response
//         setMessages(prev => [...prev, { sender: 'bot', text: '' }]);
//         typeWriterEffect(botText, (partial) => {
//           setMessages(prev => {
//             const updated = [...prev];
//             updated[updated.length - 1] = { sender: 'bot', text: partial };
//             return updated;
//           });
//         }, () => setLoading(false));

//         if (!lastContext && (userMsg.text.toLowerCase().includes('vitals') || userMsg.text.toLowerCase().includes('blood pressure'))) {
//           setLastContext(retrievedAdvice || '');
//         }
//       }
//     } catch (error) {
//       console.error('Chatbot error:', error);
//       setMessages(prev => [
//         ...prev,
//         { sender: 'bot', text: "I'm sorry, I encountered an error processing your request. Please try again later." }
//       ]);
//       setLoading(false);
//     }
//   };

//   return (
//     <ChatContainer style={{ marginTop: '60px' }}>
//       <ChatHeader>
//         <DoctorAvatar>
//           <FaUserMd size={20} />
//         </DoctorAvatar>
//         <div>
//           <h2 style={{ margin: 0 }}>Medical AI Assistant</h2>
//           <p style={{ margin: 0, opacity: 0.8, fontSize: '0.9em' }}>
//             {loading ? 'Typing...' : 'Online'}
//           </p>
//         </div>
//       </ChatHeader>

//       <ChatBody>
//         {messages.map((msg, i) => (
//           <Message key={i} sender={msg.sender}>
//             <SenderIcon sender={msg.sender}>
//               {msg.sender === 'bot' ? <FaUserMd size={10} /> : <FaUser size={10} />}
//             </SenderIcon>
//             {msg.text}
//           </Message>
//         ))}

//         {loading && (
//           <TypingIndicator>
//             <SpinningIcon />
//             <span>Dr. AI is typing...</span>
//           </TypingIndicator>
//         )}

//         <div ref={messagesEndRef} />
//       </ChatBody>

//       <InputContainer>
//         <InputField
//           value={input}
//           onChange={e => setInput(e.target.value)}
//           onKeyDown={e => e.key === 'Enter' && sendMessage()}
//           placeholder="Describe your symptoms or ask about your records (e.g., 'What is my blood pressure?')"
//           disabled={loading}
//         />
//         <SendButton onClick={sendMessage} disabled={loading || !input.trim()}>
//           <FaPaperPlane size={18} />
//         </SendButton>
//       </InputContainer>
//     </ChatContainer>
//   );
// }

// src/components/Chatbot.js
import React, { useState } from "react";
import { chooseFunction } from "../helpers/functionSelector";
import { retrieveRelevantAdvice } from "../helpers/ragHelper";

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    const updatedHistory = [...history, userMessage];
    setMessages([...messages, userMessage]);
    setHistory(updatedHistory);

    const reply = processMessage(input, updatedHistory);
    const botMessage = { sender: "bot", text: reply };

    setMessages((prev) => [...prev, botMessage]);
    setHistory((prev) => [...prev, botMessage]);
    setInput("");
  };

  const processMessage = (query, history) => {
    const chosen = chooseFunction(query);

    if (chosen) return chosen.func(1); // simulate user ID 1

    // handle context follow-up (e.g., "is it bad?")
    const lastBot = history.slice(-2, -1)[0];
    if (lastBot?.text?.includes("blood pressure") && query.toLowerCase().includes("bad")) {
      return "No, your blood pressure (120/80 mmHg) is perfectly normal.";
    }

    return retrieveRelevantAdvice(query);
  };

  return (
    <div className="chatbot p-4 max-w-md mx-auto bg-slate-100 rounded-2xl shadow-md">
      <div className="messages h-96 overflow-y-auto space-y-2">
        {messages.map((m, i) => (
          <div key={i} className={`p-2 rounded-xl ${m.sender === "user" ? "bg-blue-100 text-right" : "bg-white text-left"}`}>
            {m.text}
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          className="flex-1 p-2 border rounded-xl"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ask me something..."
        />
        <button onClick={sendMessage} className="bg-blue-600 text-white px-4 rounded-xl">
          Send
        </button>
      </div>
    </div>
  );
}
