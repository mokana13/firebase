"use client";

import { useState, useRef, useEffect } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { generateCharacterResponse } from "@/ai/flows/generate-character-response";
import { Send, User, Bot, Loader2 } from "lucide-react";

type Message = {
  id: number;
  sender: "user" | "character";
  text: string;
};

export default function Home() {
  const [characterName, setCharacterName] = useState("");
  const [characterInput, setCharacterInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isCharacterConfirmed, setIsCharacterConfirmed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState("");
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);
  
  const handleCharacterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (characterInput.trim()) {
      const trimmedName = characterInput.trim();
      setCharacterName(trimmedName);
      setIsCharacterConfirmed(true);
      setMessages([]); // Clear previous chat
      toast({
        title: "Character Set!",
        description: `You are now chatting with ${trimmedName}.`,
      });
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading || !isCharacterConfirmed) return;

    const newUserMessage: Message = {
      id: Date.now(),
      sender: "user",
      text: userInput.trim(),
    };
    setMessages((prev) => [...prev, newUserMessage]);
    setUserInput("");
    setIsLoading(true);

    try {
      const response = await generateCharacterResponse({
        characterName: characterName,
        userMessage: userInput.trim(),
      });
      
      const newCharacterMessage: Message = {
        id: Date.now() + 1,
        sender: "character",
        text: response.characterResponse,
      };
      setMessages((prev) => [...prev, newCharacterMessage]);
    } catch (error) {
      console.error("Error generating character response:", error);
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "There was a problem with the AI. Please try again.",
      });
      setMessages((prev) => prev.slice(0, -1)); // Remove user message on error
    } finally {
      setIsLoading(false);
    }
  };

  const getAvatarInitials = (sender: "user" | "character") => {
    if (sender === 'user') return "U";
    
    const initials = characterName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    return initials || "AI";
  }

  return (
    <div className="flex h-screen w-full items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-2xl h-full max-h-[90vh] flex flex-col shadow-2xl rounded-xl">
        <CardHeader className="border-b">
          <CardTitle className="text-2xl font-bold tracking-tight text-center font-headline">CharacterChat</CardTitle>
          {!isCharacterConfirmed ? (
            <form onSubmit={handleCharacterSubmit} className="flex items-center gap-2 pt-4">
              <Input
                value={characterInput}
                onChange={(e) => setCharacterInput(e.target.value)}
                placeholder="E.g., Gandalf, Sherlock Holmes..."
                className="flex-1"
                aria-label="Enter character name"
              />
              <Button type="submit">Set Character</Button>
            </form>
          ) : (
            <div className="flex justify-between items-center pt-2 text-sm text-muted-foreground">
              <p>Chatting with: <span className="font-bold text-foreground">{characterName}</span></p>
              <Button variant="link" onClick={() => { setIsCharacterConfirmed(false); setCharacterInput(characterName); }} className="p-0 h-auto">
                Change
              </Button>
            </div>
          )}
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden p-0">
          <ScrollArea className="h-full">
             <div className="p-6 space-y-6">
              {messages.length === 0 && isCharacterConfirmed && (
                <div className="text-center text-muted-foreground pt-10 animate-fade-in-up">
                  <p>Your conversation with {characterName} begins now.</p>
                  <p className="text-xs">Say hello!</p>
                </div>
              )}
               {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start gap-3 animate-fade-in-up ${
                    message.sender === "user" ? "justify-end" : ""
                  }`}
                >
                  {message.sender === "character" && (
                     <Avatar className="h-8 w-8 border">
                        <AvatarFallback className="bg-accent text-accent-foreground font-bold">{getAvatarInitials('character')}</AvatarFallback>
                     </Avatar>
                  )}
                  <div
                    className={`rounded-xl px-4 py-3 max-w-[75%] shadow-md ${
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-accent text-accent-foreground"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                  </div>
                  {message.sender === "user" && (
                    <Avatar className="h-8 w-8 border">
                      <AvatarFallback className="bg-primary text-primary-foreground font-bold">{getAvatarInitials('user')}</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-start gap-3 animate-fade-in-up">
                    <Avatar className="h-8 w-8 border">
                        <AvatarFallback className="bg-accent text-accent-foreground font-bold">{getAvatarInitials('character')}</AvatarFallback>
                    </Avatar>
                    <div className="rounded-xl px-4 py-3 bg-accent text-accent-foreground flex items-center shadow-md">
                        <Loader2 className="h-5 w-5 animate-spin" />
                    </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="border-t pt-6">
          <form onSubmit={handleSendMessage} className="flex w-full items-center gap-2">
            <Input
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder={`Message ${characterName || 'your character'}...`}
              disabled={!isCharacterConfirmed || isLoading}
              autoComplete="off"
            />
            <Button type="submit" size="icon" disabled={!isCharacterConfirmed || isLoading || !userInput.trim()}>
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
