'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Zap, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { ChatBubble, ChatBubbleMessage } from '@/components/ui/chat/chat-bubble';

import { Presentation } from '@/components/presentation';
import AllProjects from '@/components/projects/AllProjects';
import Skills from '@/components/skills';
import { Contact } from '@/components/contact';
import Resume from '@/components/resume';
import AvailabilityCard from '@/components/AvailabilityCard';

interface PresetReplyProps {
  question: string;
  reply: string;
  tool: string;
  onGetAIResponse: (question: string, tool: string) => void;
  onClose?: () => void;
}

export function PresetReply({ question, reply, tool, onGetAIResponse, onClose }: PresetReplyProps) {
  const [showAIOption, setShowAIOption] = useState(true);

  const handleGetAIResponse = () => {
    setShowAIOption(false);
    onGetAIResponse(question, tool);
  };

  const renderPresetComponent = () => {
    switch (tool) {
      case 'getPresentation':
        return <div className="mb-4 w-full overflow-hidden rounded-lg"><Presentation /></div>;
      case 'getProjects':
        return <div className="mb-4 w-full overflow-hidden rounded-lg"><AllProjects /></div>;
      case 'getSkills':
        return <div className="mb-4 w-full rounded-lg"><Skills /></div>;
      case 'getContact':
        return <div className="mb-4 w-full rounded-lg"><Contact /></div>;
      case 'getResume':
        return <div className="mb-4 w-full rounded-lg"><Resume /></div>;
      case 'getInternship':
        return <div className="mb-4 w-full rounded-lg"><AvailabilityCard /></div>;
      default:
        return null;
    }
  };

  const presetComponent = renderPresetComponent();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto mb-4 w-full max-w-3xl"
    >
      {presetComponent ? (
        <div className="w-full space-y-4">
          {presetComponent}

          {showAIOption && (
            <ChatBubble variant="received">
              <ChatBubbleMessage className="w-full bg-gray-50/80">
                <div className="w-full space-y-3 p-6">
                  {onClose && (
                    <div className="flex justify-end">
                      <Button
                        onClick={onClose}
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 rounded-full p-0 hover:bg-gray-200/50"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 px-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="flex items-center gap-1.5 text-xs text-blue-600">
                        <Zap className="h-3 w-3 flex-shrink-0" />
                        <span className="font-medium">Preset Response</span>
                      </div>
                      <span className="text-xs text-gray-500">• Saves API quota</span>
                    </div>
                    <Button
                      onClick={handleGetAIResponse}
                      variant="outline"
                      size="sm"
                      className="self-start border-0 bg-gradient-to-r from-purple-500 to-blue-500 text-xs text-white shadow-sm hover:from-purple-600 hover:to-blue-600 hover:text-white sm:self-auto"
                    >
                      <Sparkles className="mr-1.5 h-3 w-3 flex-shrink-0" />
                      Get AI Response
                    </Button>
                  </div>
                </div>
              </ChatBubbleMessage>
            </ChatBubble>
          )}
        </div>
      ) : (
        <ChatBubble variant="received">
          <ChatBubbleMessage className="w-full border border-blue-100/50 bg-blue-50/50">
            <div className="w-full space-y-4 p-6">
              {onClose && (
                <div className="flex justify-end">
                  <Button
                    onClick={onClose}
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 rounded-full p-0 hover:bg-gray-200/50"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}

              <div className="max-w-none px-2 text-sm text-gray-700">
                {reply.split('\n').map((line, index) =>
                  line.trim() === '' ? (
                    <br key={index} />
                  ) : (
                    <p key={index} className="mb-2 leading-relaxed last:mb-0">
                      {line}
                    </p>
                  )
                )}
              </div>

              {showAIOption && (
                <div className="border-t border-gray-200/60 pt-4">
                  <Button
                    onClick={handleGetAIResponse}
                    variant="outline"
                    size="sm"
                    className="border-0 bg-gradient-to-r from-purple-500 to-blue-500 text-xs text-white hover:from-purple-600 hover:to-blue-600 hover:text-white"
                  >
                    <Sparkles className="mr-1.5 h-3 w-3" />
                    Get AI Response
                  </Button>
                </div>
              )}
            </div>
          </ChatBubbleMessage>
        </ChatBubble>
      )}
    </motion.div>
  );
}