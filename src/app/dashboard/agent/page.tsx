"use client";

import { useChat } from '@ai-sdk/react';
import { useState, type FormEvent } from 'react';
import { Bot, Send, User, Zap, ZapOff, ArrowUpRight, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AgentPage() {
    const router = useRouter();
    const [input, setInput] = useState('');
    const [tokenError, setTokenError] = useState<{
        message: string; plan: string;
        actions: { label: string; url: string }[];
    } | null>(null);

    const { messages, sendMessage, status } = useChat({
        onError: async (err) => {
            try {
                const body = JSON.parse((err as unknown as { message?: string }).message ?? '{}');
                if (body.error === 'insufficient_tokens') {
                    setTokenError({ message: body.message, plan: body.current_plan ?? 'Free', actions: body.actions ?? [] });
                }
            } catch { /* not JSON */ }
        },
    });

    const isLoading = status === 'streaming' || status === 'submitted';

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;
        const text = input;
        setInput('');
        await sendMessage({ text });
    };

    return (
        <div className="flex h-screen flex-col bg-gray-950">
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-gray-800 bg-gray-900 px-6 py-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
                    <Zap className="h-4 w-4 text-white" />
                </div>
                <div>
                    <h1 className="text-sm font-semibold text-white">AI Agent</h1>
                    <p className="text-xs text-gray-400">WAT Framework</p>
                </div>
            </div>

            {/* Token Error Banner */}
            {tokenError && (
                <div className="flex items-start gap-3 border-b border-amber-500/30 bg-amber-950/50 px-5 py-3">
                    <ZapOff className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <div className="flex-1">
                        <p className="text-sm font-medium text-amber-300">{tokenError.message}</p>
                        <p className="text-xs text-amber-400/70">Current plan: {tokenError.plan}</p>
                        <div className="mt-2 flex gap-2">
                            {tokenError.actions.map(a => (
                                <button key={a.label} onClick={() => router.push(a.url)}
                                    className="flex items-center gap-1 rounded-md bg-amber-500/20 border border-amber-500/40 px-2 py-1 text-xs font-medium text-amber-300 hover:bg-amber-500/30">
                                    {a.label} <ArrowUpRight className="h-3 w-3" />
                                </button>
                            ))}
                        </div>
                    </div>
                    <button onClick={() => setTokenError(null)} className="text-amber-600 hover:text-amber-300">
                        <X className="h-4 w-4" />
                    </button>
                </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.length === 0 && (
                    <div className="flex h-full items-center justify-center">
                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600/20">
                                <Bot className="h-6 w-6 text-indigo-400" />
                            </div>
                            <p className="text-sm text-gray-400">Start a conversation</p>
                        </div>
                    </div>
                )}
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'assistant' && (
                            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600">
                                <Bot className="h-4 w-4 text-white" />
                            </div>
                        )}
                        <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${msg.role === 'user'
                                ? 'bg-indigo-600 text-white'
                                : 'bg-gray-800 text-gray-100'
                            }`}>
                            {msg.parts.map((part, i) =>
                                part.type === 'text' ? <p key={i}>{part.text}</p> : null
                            )}
                        </div>
                        {msg.role === 'user' && (
                            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-700">
                                <User className="h-4 w-4 text-gray-300" />
                            </div>
                        )}
                    </div>
                ))}
                {isLoading && (
                    <div className="flex gap-3">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600">
                            <Bot className="h-4 w-4 text-white" />
                        </div>
                        <div className="rounded-2xl bg-gray-800 px-4 py-2.5">
                            <div className="flex gap-1">
                                {[0, 1, 2].map(i => (
                                    <div key={i} className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce"
                                        style={{ animationDelay: `${i * 0.15}s` }} />
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Input */}
            <form onSubmit={onSubmit} className="border-t border-gray-800 bg-gray-900 p-4">
                <div className="flex gap-3">
                    <input
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 rounded-xl bg-gray-800 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                    <button type="submit" disabled={isLoading || !input.trim()}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                        <Send className="h-4 w-4" />
                    </button>
                </div>
            </form>
        </div>
    );
}
