import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import NoToYesDialog from './NoToYesDialog';
import YesSuccessView from './YesSuccessView';
import { HUSBAND_NAME } from '@/config/proposalConfig';

type ProposalState = 'question' | 'success';

export default function ProposalExperience() {
  const [state, setState] = useState<ProposalState>('question');
  const [showNoDialog, setShowNoDialog] = useState(false);

  const handleYes = () => {
    setState('success');
  };

  const handleNo = () => {
    setShowNoDialog(true);
  };

  const handleNoDialogConfirm = () => {
    setShowNoDialog(false);
    setState('success');
  };

  const handleStartOver = () => {
    setState('question');
    setShowNoDialog(false);
  };

  if (state === 'success') {
    return <YesSuccessView onStartOver={handleStartOver} />;
  }

  return (
    <>
      <Card className="w-full max-w-4xl shadow-2xl border-2 border-rose-200 dark:border-rose-800 bg-white/95 dark:bg-rose-950/95 backdrop-blur">
        <CardContent className="p-8 md:p-12 lg:p-16">
          <div className="space-y-8">
            {/* Hero Image */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/assets/generated/proposal-hero.dim_1600x900.png"
                alt="Romantic proposal illustration"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Ring Icon */}
            <div className="flex justify-center">
              <div className="relative">
                <img
                  src="/assets/generated/ring-icon.dim_256x256.png"
                  alt="Ring"
                  className="w-24 h-24 md:w-32 md:h-32 animate-pulse"
                />
              </div>
            </div>

            {/* Question */}
            <div className="text-center space-y-4">
              <div className="mb-4">
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-rose-700 dark:text-rose-300 tracking-wide">
                  {HUSBAND_NAME}
                </p>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-rose-600 dark:text-rose-400 tracking-tight">
                Will you marry me?
              </h1>
              <p className="text-lg md:text-xl text-rose-800 dark:text-rose-300 font-medium">
                You mean everything to me. Let's spend forever together.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button
                onClick={handleYes}
                size="lg"
                className="text-xl px-12 py-8 bg-rose-600 hover:bg-rose-700 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 rounded-2xl font-bold"
              >
                <Heart className="mr-3 h-6 w-6 fill-current" />
                Yes! Forever!
              </Button>
              <Button
                onClick={handleNo}
                variant="outline"
                size="lg"
                className="text-xl px-12 py-8 border-2 border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 rounded-2xl font-bold"
              >
                No
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <NoToYesDialog
        open={showNoDialog}
        onConfirm={handleNoDialogConfirm}
      />
    </>
  );
}
