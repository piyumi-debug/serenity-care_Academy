import React, { useState } from 'react';
import axios from 'axios';

function StyloChat() {
    const [messages, setMessages] = useState([{ sender: 'stylo', text: "Hi, I'm Stylo 👗! Ask me anything about fashion!" }]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const newMessages = [...messages, { sender: 'user', text: input }];
        setMessages(newMessages);
        setInput('');
        setLoading(true);

        try {
            const res = await axios.post('http://localhost:5000/stylo', {
                model: "gpt-3.5-turbo",
                messages: [
                    { role: "system", content: "You are Stylo, a helpful, trendy AI fashion stylist. Be casual and helpful." },
                    ...newMessages.map(m => ({
                        role: m.sender === 'user' ? 'user' : 'assistant',
                        content: m.text
                    }))
                ],
                max_tokens: 150
            }, {
                headers: {
                    Authorization: `Bearer YOUR_OPENAI_API_KEY`,
                    'Content-Type': 'application/json'
                }
            });

            const reply = res.data.choices[0].message.content;
            setMessages([...newMessages, { sender: 'stylo', text: reply }]);
        } catch (err) {
            setMessages([...newMessages, { sender: 'stylo', text: "Oops, something went wrong!" }]);
        }

        setLoading(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') sendMessage();
    };

    return (
        <div className="max-w-2xl mx-auto mt-12 px-4">
            <h2 className="text-2xl font-bold mb-4 text-center text-pink-600">💬 Chat with Stylo</h2>
            <div className="border rounded-xl p-4 bg-white shadow-md h-[400px] overflow-y-scroll mb-4 space-y-2">
                {messages.map((msg, index) => (
                    <div key={index} className={`p-2 rounded-md max-w-[80%] ${msg.sender === 'user' ? 'ml-auto bg-gray-200' : 'bg-pink-100'}`}>
                        <strong>{msg.sender === 'user' ? 'You' : 'Stylo'}:</strong> {msg.text}
                    </div>
                ))}
                {loading && <p className="text-sm italic text-gray-500">Stylo is typing...</p>}
            </div>
           <div className="flex gap-2">
                <input
                     type="text"
                   value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                     placeholder="Ask Stylo about your outfit..."
                     className="flex-1 p-3 border rounded-lg shadow-sm"
                 />
                 <button
                     onClick={sendMessage}
                     className="bg-pink-500 text-white px-5 py-2 rounded-lg hover:bg-pink-600 transition"
                 >
                     Send
                 </button>
             </div>
         </div>
     );
 }

 export default StyloChat;
