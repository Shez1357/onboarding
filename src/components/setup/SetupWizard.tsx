"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { TopBar } from "@/components/layout/TopBar";
import { SetupSuccess } from "@/components/setup/SetupSuccess";
import { StepCalendar } from "@/components/setup/steps/StepCalendar";
import { StepCompany } from "@/components/setup/steps/StepCompany";
import { StepGreeting } from "@/components/setup/steps/StepGreeting";
import { StepPhone } from "@/components/setup/steps/StepPhone";
import { useAuth } from "@/contexts/AuthContext";
import { SETUP_STEPS, SetupData } from "@/types";

const variants = {
  enter: (d: number) => ({ x: d > 0 ? 24 : -24, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d > 0 ? -24 : 24, opacity: 0 }),
};

function canProceed(step: number, data: SetupData): boolean {
  switch (step) {
    case 1:
      return data.companyName.trim().length > 0 && data.industry.length > 0;
    case 2:
      return data.phoneOption === "new" || data.existingNumber.trim().length > 0;
    case 3:
      return true;
    case 4:
      return true;
    default:
      return false;
  }
}

export function SetupWizard() {
  const { setupData, updateSetup, completeSetup, email } = useAuth();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [finished, setFinished] = useState(false);
  const [calendarDone, setCalendarDone] = useState(false);

  const next = useCallback(() => {
    setDirection(1);
    setStep((s) => Math.min(s + 1, SETUP_STEPS));
  }, []);

  const back = useCallback(() => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
  }, []);

  const finish = useCallback(() => {
    completeSetup(setupData);
    setFinished(true);
  }, [completeSetup, setupData]);

  const handleCalendarAction = useCallback(() => {
    setCalendarDone(true);
    finish();
  }, [finish]);

  if (finished) {
    return (
      <div className="min-h-dvh flex flex-col bg-lumi-bg">
        <TopBar
          showSignIn={false}
          right={
            <span className="text-xs text-lumi-muted truncate max-w-[120px] sm:max-w-none hidden sm:inline">
              {email}
            </span>
          }
        />
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6">
          <SetupSuccess />
        </main>
      </div>
    );
  }

  const renderStep = () => {
    const props = { data: setupData, update: updateSetup };
    switch (step) {
      case 1:
        return <StepCompany {...props} />;
      case 2:
        return <StepPhone {...props} />;
      case 3:
        return <StepGreeting {...props} />;
      case 4:
        return (
          <StepCalendar
            {...props}
            onConnect={handleCalendarAction}
          />
        );
      default:
        return null;
    }
  };

  const proceed = canProceed(step, setupData);
  const isCalendarStep = step === 4;

  return (
    <div className="min-h-dvh flex flex-col bg-lumi-bg">
      <TopBar
        showSignIn={false}
        right={
          <span className="text-[10px] sm:text-xs text-lumi-muted truncate max-w-[100px] sm:max-w-[200px]">
            {email}
          </span>
        }
      />

      <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 min-w-0">
        <ProgressBar step={step} />
      </div>

      <main className="flex-1 flex flex-col w-full max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <div className="flex-1 py-6 sm:py-10 md:py-14">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        {!isCalendarStep && (
          <footer className="sticky bottom-0 py-4 sm:py-5 bg-lumi-bg/90 backdrop-blur-xl border-t border-lumi-border/60 -mx-4 px-4 sm:-mx-6 sm:px-6">
            <div className="flex items-center justify-between gap-3 max-w-2xl mx-auto w-full">
              <Button
                variant="ghost"
                onClick={back}
                disabled={step === 1}
                className={step === 1 ? "invisible" : ""}
              >
                Back
              </Button>
              <Button onClick={next} disabled={!proceed}>
                Continue
              </Button>
            </div>
          </footer>
        )}

        {isCalendarStep && !calendarDone && (
          <footer className="h-4 sm:h-6" aria-hidden />
        )}
      </main>
    </div>
  );
}