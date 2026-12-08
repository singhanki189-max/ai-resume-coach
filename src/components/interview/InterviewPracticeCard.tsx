import { Mic, MicOff, SkipForward, Sparkles, Square, Volume2, VolumeX } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VoiceListeningPanel } from "@/components/interview/VoiceListeningPanel";

type InterviewPracticeCardProps = {
  jobRole: string;
  remainingTime: string;
  isListening: boolean;
  botVoiceEnabled: boolean;
  micLevel: number;
  liveTranscript: string;
  isInterviewActive: boolean;
  loading: boolean;
  children?: ReactNode;
  onNextQuestion: () => void;
  onSkipQuestion: () => void;
  onShowIdealAnswer: () => void;
  onRateAnswer: () => void;
  onToggleBotVoice: () => void;
  onToggleListening: () => void;
  onStopInterview: () => void;
};

export const InterviewPracticeCard = ({
  jobRole,
  remainingTime,
  isListening,
  botVoiceEnabled,
  micLevel,
  liveTranscript,
  isInterviewActive,
  loading,
  children,
  onNextQuestion,
  onSkipQuestion,
  onShowIdealAnswer,
  onRateAnswer,
  onToggleBotVoice,
  onToggleListening,
  onStopInterview,
}: InterviewPracticeCardProps) => {
  return (
    <Card className="border-border/70 bg-card/95 backdrop-blur">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Live Interview</CardTitle>
        <p className="text-sm text-muted-foreground">
          HR coach asks one question at a time for <span className="font-medium text-foreground">{jobRole || "your selected role"}</span>.
        </p>
      </CardHeader>
      <CardContent className="space-y-4 p-4 pt-0 sm:p-6 sm:pt-0">
        <div className="rounded-xl border border-border bg-background/60 p-3">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <div className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground">
              Voice mode: {isListening ? "Listening continuously" : "Idle"}
            </div>
            <div className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground">
              Bot audio: {botVoiceEnabled ? "On" : "Off"}
            </div>
            <div className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground">
              Time left: {remainingTime} / 30:00
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" type="button" onClick={onNextQuestion} disabled={!isInterviewActive || loading}>
              <Sparkles className="h-4 w-4" /> Next question
            </Button>
            <Button variant="secondary" size="sm" type="button" onClick={onSkipQuestion} disabled={!isInterviewActive || loading}>
              <SkipForward className="h-4 w-4" /> Skip question
            </Button>
            <Button
              variant="soft"
              size="sm"
              type="button"
              disabled={!isInterviewActive || loading}
              onClick={onShowIdealAnswer}
            >
              Show ideal answer
            </Button>
            <Button
              variant="soft"
              size="sm"
              type="button"
              disabled={!isInterviewActive || loading}
              onClick={onRateAnswer}
            >
              Rate my answer
            </Button>
            <Button variant="outline" size="sm" type="button" onClick={onToggleBotVoice}>
              {botVoiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              {botVoiceEnabled ? "Bot voice on" : "Bot voice off"}
            </Button>
            {isListening ? (
              <Button variant="outline" size="sm" type="button" onClick={onToggleListening}>
                <MicOff className="h-4 w-4" /> Stop listening
              </Button>
            ) : (
              <Button variant="outline" size="sm" type="button" onClick={onToggleListening} disabled={loading || !isInterviewActive}>
                <Mic className="h-4 w-4" /> Start listening
              </Button>
            )}
            <Button variant="destructive" size="sm" type="button" onClick={onStopInterview} disabled={loading || !isInterviewActive}>
              <Square className="h-4 w-4" /> Stop interview
            </Button>
          </div>

          <div className="mt-3">
            <VoiceListeningPanel isListening={isListening} transcript={liveTranscript} micLevel={micLevel} />
          </div>
        </div>
        {children}
      </CardContent>
    </Card>
  );
};
