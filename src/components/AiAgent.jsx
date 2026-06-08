import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { Send, Bot, User, Loader, Sparkles } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { motion } from 'framer-motion';
import './AiAgent.css';

const AiAgent = () => {
  const { geminiApiKey, addTask, clearAllTasks } = useStore();
  const [messages, setMessages] = useState([{ role: 'model', text: 'Hello! I am your AI assistant. How can I help you today?' }]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  
  // Store the chat session
  const [chatSession, setChatSession] = useState(null);
  const [sessionKey, setSessionKey] = useState(0);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!geminiApiKey) return;
    
    try {
      const genAI = new GoogleGenerativeAI(geminiApiKey);
      const model = genAI.getGenerativeModel({ 
        model: "gemini-flash-latest",
        tools: [{
          functionDeclarations: [
            {
              name: "add_task",
              description: "Adds a new task to the user's priority task list.",
              parameters: {
                type: "OBJECT",
                properties: {
                  task: { type: "STRING", description: "The task description" }
                },
                required: ["task"]
              }
            },
            {
              name: "get_system_time",
              description: "Gets the current local time.",
              parameters: {
                type: "OBJECT",
                properties: {
                  timezone: { type: "STRING", description: "Optional timezone string" }
                }
              }
            },
            {
              name: "get_weather",
              description: "Gets the current weather for a specified location (defaults to Hyderabad coordinates).",
              parameters: {
                type: "OBJECT",
                properties: {
                  latitude: { type: "NUMBER" },
                  longitude: { type: "NUMBER" }
                }
              }
            },
            {
              name: "get_crypto_price",
              description: "Gets the current price of a cryptocurrency in INR. Can also be used to get Gold prices by querying 'pax-gold'.",
              parameters: {
                type: "OBJECT",
                properties: {
                  coinId: { type: "STRING", description: "The CoinGecko ID of the coin, e.g., bitcoin, pax-gold" }
                },
                required: ["coinId"]
              }
            },
            {
              name: "search_news",
              description: "Searches the latest news headlines for a specific topic.",
              parameters: {
                type: "OBJECT",
                properties: {
                  topic: { type: "STRING", description: "The topic to search for, e.g., 'Apple', 'Artificial Intelligence'" }
                },
                required: ["topic"]
              }
            },
            {
              name: "clear_all_tasks",
              description: "Clears all tasks from the user's priority task list.",
              parameters: {
                type: "OBJECT",
                properties: {
                  confirm: { type: "BOOLEAN", description: "Set to true to confirm the action" }
                }
              }
            }
          ]
        }],
        systemInstruction: "You are a helpful AI assistant built into a dashboard. You can help users manage tasks (add or clear), get real-time weather, search the latest news, and check crypto/gold prices. When asked to do something you have a tool for, USE THE TOOL. To check the price of Gold, use get_crypto_price with coinId 'pax-gold'. Keep answers concise and professional."
      });
      
      const session = model.startChat();
      setChatSession(session);
    } catch (e) {
      console.error("Failed to initialize AI:", e);
    }
  }, [geminiApiKey, sessionKey]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || !geminiApiKey || !chatSession) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsTyping(true);

    try {
      let result = await chatSession.sendMessage(userText);
      let response = result.response;
      
      const getCalls = (res) => {
        let calls = res.functionCalls ? (typeof res.functionCalls === 'function' ? res.functionCalls() : res.functionCalls) : [];
        if (!calls || calls.length === 0) {
          const parts = res.candidates?.[0]?.content?.parts || [];
          calls = parts.map(p => p.functionCall).filter(Boolean);
        }
        return calls;
      };

      // Handle function calls robustly with a loop in case it calls multiple tools sequentially
      let currentCalls = getCalls(response);
      
      while (currentCalls && currentCalls.length > 0) {
        const functionResponses = [];
        
        for (const call of currentCalls) {
          let callResult = { error: "Unknown function" };
          
          try {
            if (call.name === 'add_task') {
              const taskArgs = call.args;
              addTask(taskArgs.task);
              callResult = { success: true, message: `Added task: ${taskArgs.task}` };
            } else if (call.name === 'get_system_time') {
              callResult = { time: new Date().toLocaleTimeString() };
            } else if (call.name === 'get_weather') {
              const lat = call.args.latitude || 17.3850;
              const lon = call.args.longitude || 78.4867;
              const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`);
              const data = await res.json();
              callResult = { temperature: data.current?.temperature_2m, code: data.current?.weather_code };
            } else if (call.name === 'get_crypto_price') {
              const coinId = call.args.coinId || 'bitcoin';
              const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=inr`);
              const data = await res.json();
              callResult = { price_inr: data[coinId]?.inr || "Not found" };
            } else if (call.name === 'clear_all_tasks') {
              clearAllTasks();
              callResult = { success: true, message: "All tasks have been cleared." };
            } else if (call.name === 'search_news') {
              const topic = call.args.topic || 'technology';
              const encoded = encodeURIComponent(topic);
              const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fnews.google.com%2Frss%2Fsearch%3Fq%3D${encoded}%26hl%3Den-IN%26gl%3DIN%26ceid%3DIN%3Aen`);
              const data = await res.json();
              callResult = { articles: data.items?.slice(0, 3).map(i => i.title) || [] };
            }
          } catch (e) {
            callResult = { error: e.message };
          }
          
          functionResponses.push({
            functionResponse: {
              name: call.name,
              response: callResult
            }
          });
        }
        
        // Send function results back to the model
        result = await chatSession.sendMessage(functionResponses);
        response = result.response;
        currentCalls = getCalls(response);
      }

      let modelText = "";
      try {
        modelText = response.text();
      } catch (e) {
        console.error("Text extraction failed:", e);
      }
      
      if (!modelText || modelText.trim() === "") {
        const parts = response.candidates?.[0]?.content?.parts;
        modelText = parts ? `[Debug: Model returned no text. Raw parts: ${JSON.stringify(parts)}]` : "I processed the data but encountered an error generating the text summary.";
      }
      
      setMessages(prev => [...prev, { role: 'model', text: modelText }]);
    } catch (err) {
      console.error(err);
      
      let errorMessage = `Error: ${err.message}`;
      
      if (err.message && err.message.includes('500')) {
        errorMessage = "The Gemini API encountered a 500 Internal Error (this is a known issue with long tool-calling histories on Google's backend). I've automatically cleared my internal conversation history to recover. Please re-send your last message!";
        setSessionKey(prev => prev + 1);
      }
      
      // If it's a 404, let's debug what models are actually available to the user's key
      if (err.message && err.message.includes('404')) {
        try {
          const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${geminiApiKey}`);
          const data = await res.json();
          if (data.models) {
            const modelNames = data.models.map(m => m.name.replace('models/', '')).join(', ');
            errorMessage = `Model not found error. Your API key has access to these models: ${modelNames}. I will try to auto-fix this in the code.`;
          } else {
            errorMessage = `Model not found error. Could not fetch available models. API response: ${JSON.stringify(data)}`;
          }
        } catch (fetchErr) {
          errorMessage += ` (Also failed to fetch available models: ${fetchErr.message})`;
        }
      }
      
      setMessages(prev => [...prev, { role: 'model', text: errorMessage }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="ai-panel glass-panel">
      <div className="ai-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles color="var(--accent-purple)" />
          <h3 style={{ margin: 0 }}>AI Assistant</h3>
        </div>
      </div>

      <div className="ai-messages">
        {!geminiApiKey ? (
          <div className="api-key-warning">
            Please enter your Gemini API Key in Settings to enable the AI Agent.
          </div>
        ) : (
          messages.map((msg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`message-wrapper ${msg.role}`}
            >
              <div className="message-avatar">
                {msg.role === 'model' ? <Bot size={16} /> : <User size={16} />}
              </div>
              <div className="message-bubble">
                {msg.text}
              </div>
            </motion.div>
          ))
        )}
        {isTyping && (
          <div className="message-wrapper model">
            <div className="message-avatar"><Bot size={16} /></div>
            <div className="message-bubble typing-indicator">
              <Loader size={16} className="spin" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="ai-input-form">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={geminiApiKey ? "Ask me to add a task..." : "API key required..."}
          disabled={!geminiApiKey || isTyping}
        />
        <button type="submit" disabled={!input.trim() || !geminiApiKey || isTyping}>
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default AiAgent;
